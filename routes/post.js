const express = require("express");
const router = express.Router();
const Post = require("../models/post.js")
router.post("/",async (req,res)=>{
	//console.log(req.body); se utiliza para la respuesta del post en consola
	const post= new Post({
		tittle: req.body.tittle,
		description: req.body.description
	});
	try{
		const savedPost= await post.save();//metodo que guarda en la db
		res.json(savedPost);
	} catch(error){
		res.json({message:error});
	}
});
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error });
  }
});
/**
 * bloque para mostrar solo un post por el id
*/

router.get("/:postId", async (req,res)=>{
	try{
		const post=await Post.findById(req.params.postId);//encuentra por id
		res.json(post);
	} catch (error){
		res.json({message:error});
	}
} ) ;

/**
 * bloque para borrar un post
*/

router.delete("/:postId",async (req, res)=>{
	try{
		const removedPost=await Post.remove({_id: req.params.postId});//borra
			res.json({message:error});
	} catch (error){
		res.json({message:error});
	}
});
 
 /**
  * Actualizar un post
  */
	router.patch("/:postId", async (req, res)=>{//patch para actualizar
	 try{
	 	const updatePost=await Post.updateOne(//actualizar de uno en uno
	 		{_id: req.params.postId},
	 		{$set:{tittle:req.body.tittle}});
	 	res.json(updatePost);
	 } catch (error){
	 	res.json({message:error});
	 }
});

	module.exports=router;//devuelve como modulo lo que se le asigna a route