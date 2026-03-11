import express from "express"
const router = express.Router();


router.get('/',(req,res)=>{
    res.json({
        "httpMethod": "get",
        
    })
})
router.put('/',(req,res)=>{
    res.json({
        "message": "put initialized"
    })
})
router.post('/',(req,res)=>{
    res.json({
        "message": "post initialized"
    })
})
router.delete('/',(req,res)=>{
    res.json({
        "message": "delete initialized"
    })
})



export default router