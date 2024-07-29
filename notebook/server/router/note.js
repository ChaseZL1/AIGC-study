const router = require('@koa/router')();
const jwt = require('../utils/jwt.js');
const {findNoteListByType} = require('../controller/index.js')

router.get('/findNoteListByType',jwt.verify(),async(ctx)=>{
    //校验token合理再去数据库中查找数据再返回给前端
    const {note_type} = ctx.request.query
    // console.log(note_type);
    const res = await findNoteListByType(note_type,ctx.userId)
    console.log(res);
})


module.exports = router