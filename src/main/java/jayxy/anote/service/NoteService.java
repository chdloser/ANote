package jayxy.anote.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import jayxy.anote.config.MyBatisPlusConfig;
import jayxy.anote.entity.Note;
import jayxy.anote.mapper.NoteMapper;
import org.apache.ibatis.session.SqlSession;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.LocalDateTime;
import java.util.List;

public class NoteService {
    private static final Logger log = LoggerFactory.getLogger(NoteService.class);
    volatile NoteMapper noteMapper;
    private NoteMapper getMapper(){
        if(noteMapper == null){
            synchronized (NoteService.class){
                if(noteMapper == null){
                    // 从MPConfig获取SqlSession，进而获取Mapper
                    try {
                        SqlSession sqlSession = MyBatisPlusConfig.getSqlSession();
                        this.noteMapper = sqlSession.getMapper(NoteMapper.class);
                    }catch (Exception e){
                        throw new RuntimeException(e);
                    }
                }
            }
        }
        return noteMapper;
    }
    public List<Note> getNoteList(){
        try {
            NoteMapper mapper = getMapper();
            List<Note> noteList = mapper.selectList(new QueryWrapper<>());
            return noteList;
        }catch (Exception e){
            log.info("查询异常：", e);
        }
        return List.of();
    }
    public Note getNoteById(int id){
        NoteMapper mapper = getMapper();
        Note note = mapper.selectById(id);
        note.setLastViewTime(LocalDateTime.now());
        updateNode(note);
        return note;
    }

    public Integer createNote(Note note) {
        int i = getMapper().insert(note);
        return i;
    }

    public Integer deleteById(Integer id) {
        int i = getMapper().deleteById(id);
        return i;
    }

    public Integer updateNode(Note note) {
        int i = getMapper().updateById(note);
        return i;
    }
}
