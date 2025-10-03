package jayxy.anote.config;

import com.baomidou.mybatisplus.annotation.DbType;
import com.baomidou.mybatisplus.core.MybatisConfiguration;
import com.baomidou.mybatisplus.core.MybatisSqlSessionFactoryBuilder;
import com.baomidou.mybatisplus.extension.plugins.MybatisPlusInterceptor;
import com.baomidou.mybatisplus.extension.plugins.inner.PaginationInnerInterceptor;
import org.apache.ibatis.mapping.Environment;
import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;
import org.apache.ibatis.session.SqlSession;
import org.apache.ibatis.session.SqlSessionFactory;
import org.apache.ibatis.transaction.TransactionFactory;
import org.apache.ibatis.transaction.jdbc.JdbcTransactionFactory;

import javax.sql.DataSource;

public class MyBatisPlusConfig {
    // 单例SqlSessionFactory（避免重复创建，节省资源）
    private static volatile SqlSessionFactory sqlSessionFactory;

    // 1. 配置数据源（HikariCP为例）
    public static DataSource getDataSource() {
        HikariConfig config = new HikariConfig();
        config.setJdbcUrl("jdbc:mysql://localhost:3306/anote?useSSL=false&serverTimezone=UTC");
        config.setUsername("root");
        config.setPassword("1111");
        config.setDriverClassName("com.mysql.cj.jdbc.Driver");
        return new HikariDataSource(config);
    }

    // 2. 关键修正：用MybatisSqlSessionFactoryBuilder创建SqlSessionFactory（无Spring依赖）
    public static SqlSessionFactory getSqlSessionFactory() throws Exception {
        if (sqlSessionFactory == null) {
            synchronized (MyBatisPlusConfig.class) {
                if (sqlSessionFactory == null) {
                    // 初始化MP的SqlSessionFactory构建器（替代Spring的FactoryBean）
                    MybatisSqlSessionFactoryBuilder builder = new MybatisSqlSessionFactoryBuilder();
                    // 创建事务工厂（JDBC原生事务）
                    TransactionFactory transactionFactory = new JdbcTransactionFactory();
                    // 创建环境（Environment），关联数据源和事务工厂
                    Environment environment = new Environment(
                            "12",        // 环境ID
                            transactionFactory,    // 事务工厂
                            getDataSource()        // 数据源
                    );
                    // 配置MyBatis核心参数
                    MybatisConfiguration mybatisConfig = new MybatisConfiguration(environment);
                    mybatisConfig.setMapUnderscoreToCamelCase(false); // 驼峰映射
                    mybatisConfig.setLogImpl(org.apache.ibatis.logging.stdout.StdOutImpl.class); // 打印SQL

                    // 配置MP插件（分页插件）
                    MybatisPlusInterceptor interceptor = new MybatisPlusInterceptor();
                    interceptor.addInnerInterceptor(new PaginationInnerInterceptor(DbType.MYSQL));
                    mybatisConfig.addInterceptor(interceptor); // 将插件添加到MyBatis配置

                    // 扫描Mapper接口（告诉MyBatis去哪里找Mapper）
                    mybatisConfig.addMappers("jayxy.anote.mapper");

                    // 构建SqlSessionFactory（核心步骤，无任何Spring依赖）
                    sqlSessionFactory = builder.build(mybatisConfig);
                }
            }
        }
        return sqlSessionFactory;
    }
    // 3. 获取SqlSession（自动提交事务，简化Web场景使用）
    public static SqlSession getSqlSession() throws Exception {
        return getSqlSessionFactory().openSession(true); // true：自动提交事务
    }
}