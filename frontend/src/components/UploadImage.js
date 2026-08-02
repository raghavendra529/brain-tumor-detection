import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function UploadImage(){

const [file,setFile]=useState(null)
const [preview,setPreview]=useState(null)
const [loading,setLoading]=useState(false)

const navigate = useNavigate()

const handleFile=(e)=>{

const img=e.target.files[0]

setFile(img)

if(img){
setPreview(URL.createObjectURL(img))
}

}

const detectTumor=async()=>{

if(!file){
alert("Upload MRI image")
return
}

setLoading(true)

const formData=new FormData()
formData.append("file",file)

try{

const res=await axios.post(
"http://127.0.0.1:8000/predict",
formData
)

navigate("/result",{
state:res.data
})

}catch(err){

console.error(err)
alert("Prediction failed")

}

setLoading(false)

}

return(

<div>

<input type="file" onChange={handleFile}/>

{preview && (
<img
src={preview}
className="preview-image"
alt="MRI"
/>
)}

<br/>

<button
className="detect-btn"
onClick={detectTumor}
>
Detect Tumor
</button>

{loading && <div className="loader"></div>}

</div>

)

}

export default UploadImage