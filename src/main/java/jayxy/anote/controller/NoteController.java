package jayxy.anote.controller;

import jayxy.anote.entity.Note;
import jayxy.anote.service.NoteService;
import jayxy.msc.annotation.Api;
import jayxy.msc.annotation.Get;
import jayxy.msc.annotation.Param;
import jayxy.msc.annotation.Post;

import java.util.List;

@Api("/api")
public class NoteController {
    NoteService noteService = new NoteService();

    @Get("/notes")
    public List<Note> getNotes() {
        return noteService.getNoteList();
    }
    @Post("/notes/detail")
    public Note getNoteById(@Param("id") Integer id) {
        return noteService.getNoteById(id);
    }
    @Post("/notes/create")
    public Integer createNote(Note note) {
        return noteService.createNote(note);
    }
    @Post("/notes/update")
    public Integer updateNote(Note note) {
        return noteService.updateNode(note);
    }
    @Post("/notes/delete")
    public Integer deleteNote(@Param("id") Integer id) {
        return noteService.deleteById(id);
    }

}
