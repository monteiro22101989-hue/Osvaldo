const express = require('express');
const router = express.Router();
const Character = require("./Character");
const path = require("path");
const multer = require("multer");
const Chapter = require('../chapter/Chapter');
const { Op } = require("sequelize");
const adminauth = require("../middlewares/adminAuth")

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../public/uploads"));
    },
    filename: (req, file, cb) => {
        const extensao = path.extname(file.originalname).toLowerCase();
        const nomeArquivo = Date.now() + extensao;
        cb(null, nomeArquivo);
    }
});

const upload = multer({ storage: storage });


router.get("/character/index",adminauth, (req,res) =>{
    var search = req.query.search; // filtro
    var condition = {}; // filtro

    if(search){
        condition ={
            [Op.or]:[
                {
                    name: {
                        [Op.like]: `%${search}%`
                    }
                },
                {
                    nickname: {
                        [Op.like]: `%${search}%`
                    }
                },
                {
                    state: {
                        [Op.like]: `%${search}%`
                    }
                }
                    
            ]
        }
    }

    Character.findAll({
        where: condition, // isso aqui e por conta do filtro da pagina
        order:[
            ['id','DESC']
        ],
        limit: 10
    }).then( characters =>{
        res.render("character/index",{
            characters: characters,
            search: search
        })
    })
    
})

router.get("/character/admin/new", adminauth,(req,res) =>{
    res.render("character/admin/new");
})

router.post("/character/admin/save",adminauth, upload.single("image"), (req,res)=>{
   var name = req.body.name;
    var nickname = req.body.nickname;
    var description = req.body.description;
    var appearance = req.body.appearance;
    var personality = req.body.personality;
    var story = req.body.story;
    var gols = req.body.goals;
    var state = req.body.state;
    var state_on_story = req.body.stateStory;
    var image = null;
    
    if(req.file){
        image = "/uploads/" + req.file.filename;
    }

    console.log(name, nickname, description, appearance, personality, story, gols, state, state_on_story);
    if(name ){
        Character.create({
            name: name,
            nickname: nickname,
            description: description,
            appearance: appearance,
            personality: personality,
            story: story,
            gols: gols,
            state: state,
            state_on_story: state_on_story,
            image: image
           
        }).then(()=>{
            res.redirect("/character/index");
        }).catch((error)=>{
            res.redirect("/character/admin/new");
        })
    }else{
        res.redirect("/character/admin/new");
    }

})


router.post("/character/delete",adminauth, (req,res) =>{
    var id = req.body.id;
    
    Character.findByPk(id).then(characters =>{
        if(!characters){
            return null //res.redirect("/character/index");
        }else{
            return characters.setCapitulos([]).then(()=>{
                return characters.destroy()
            })
        }
    }).then(() =>{
        res.redirect("/character/index")
    }).catch(error =>{
        console.log(error);
        res.status(500).send("error to delet chapter")
    })
        
    
})

router.get("/character/read/:id",adminauth, (req,res) =>{
    var id = req.params.id;
    if(id){
        
        Character.findByPk(id).then(characters =>{
            if(!characters){
                res.redirect("/character/index")
            }
            
            Character.findOne({
                where:{
                    id:{
                        [Op.lt]:characters.id
                    }
                },
                order:[['id','DESC']]
            }).then(previous =>{
                Character.findOne({
                    where:{
                        id:{
                            [Op.gt]: characters.id,
                        }
                    },
                    order:[['id','ASC']]
                }).then(next =>{
                    
                    res.render("character/read",{
                        characters: characters,
                        previous:previous,
                        next:next
                    })
                }).catch(error =>{
                    console.log(error);
                    res.redirect("/character/index");
                })
            }).catch((error)=>{
                console.log("error to find the character");
                res.redirect("/character/index")
            })   
        })
    }
})

router.get("/character/admin/update/:id",adminauth,(req,res) =>{
    var id = req.params.id;

    if(isNaN(Number(id))){
        return res.redirect("/character/index")
    }

    Character.findByPk(id).then(characters =>{
        if(characters){
            res.render("character/admin/update",{
                characters: characters
            })
        }else{
            res.redirect("character/index")
        }
    }).catch(error =>{
        console.log("error to send to update page", error);
    })
    
})

router.post("/character/save",adminauth,(req,res) =>{
    var name = req.body.name;
    var nickname = req.body.nickname;
    var description = req.body.description;
    var appearance = req.body.appearance;
    var personality = req.body.personality;
    var story = req.body.story;
    var gols = req.body.goals;
    var state = req.body.state;
    var state_on_story = req.body.stateStory;
    var id = req.body.id;
    var image = null

    if(req.file){
        image = "/uploads/" + req.file.filename;
    }

    if(name){
        Character.update({
            name: name,
            nickname: nickname,
            description: description,
            appearance: appearance,
            personality: personality,
            story: story,
            gols: gols,
            state: state,
            state_on_story: state_on_story,
            image: image
        },{

            where:{
                id:id
            }
        }).then( () =>{
            res.redirect(`/character/read/${id}`)
        }).catch(error =>{
            res.redirect("/character/index")
        })
    } else{
        res.redirect("/character/index")
    }
})


router.get("/character/page/:num",adminauth,(req,res)=>{
    var page = req.params.num;
    var offset = 0; // result will be showed after this number
    var amount = 10;
    if(isNaN(page) || page == 1){
        offset = amount;
    } else{
        offset = (parseInt(page)) * amount; // numero da pagina vezes isso pois sera apresentado sempre acima das ultimas 20
    }

    Character.findAndCountAll({
        limit: amount,
        offset: offset,
        order:[
            ['id','DESC']
        ]
    }).then(characters =>{
        var next;

        if(offset + amount >= characters.count){
            next = false;
        } else{
            next = true;
        }

        var result ={
            next: next,
            characters: characters,
            page: parseInt(page)
        }

        
        res.render("character/page",{
            result: result,
            characters: characters.rows
        })
    })
        

})

module.exports = router;