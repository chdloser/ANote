package jayxy.anote;

import jayxy.msc.MscApplication;
import lombok.extern.slf4j.Slf4j;

@Slf4j
public class AnoteApplication {
    public static void main(String[] args) {
        // 全局默认日志级别：INFO
        System.setProperty("org.slf4j.simpleLogger.encoding", "UTF-8"); // 字符集
        System.setProperty("org.slf4j.simpleLogger.defaultLogLevel", "INFO");
        MscApplication.run(AnoteApplication.class, args);
    }
}
