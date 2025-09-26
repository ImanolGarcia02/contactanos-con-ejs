import {Router} from "express"
const router = Router()

router.get("/", function(req, res){
      res.render("home")
})

router.get("/info", function(req, res){
	res.render("info")
})

router.get("/contacto", function(req, res){
      res.render("contacto")
})

export default router