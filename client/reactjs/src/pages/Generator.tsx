import Title from "../components/Title"
import UploadZone from "../components/UploadZone"
import { useState } from "react";
function Generator() {
  const [name,setName]  = useState('');
   const [productImage, setProductImage] = useState(null);
    const [productdesc, setproductdesc] = useState(null);
    const [aspectRatio, setAspectRatio] = useState('9:16');
    const [productImage2, setProductImage2] = useState<File | null>(null);
    const [modelImage, setModelImage] = useState<File | null>(null);
    const [userprompt, setUserPrompt] = useState('');
     const [isgenerating, setIsGenerating] = useState(false);

     const handlefilechange=(e: React.ChangeEvent<HTMLInputElement>, type: string) =>{
      const file = e.target.files?.[0] || null;
      if(type === 'product1'){
        setProductImage(file);
      }else if(type === 'product2'){
        setProductImage2(file);
      }else if(type === 'model'){
        setModelImage(file);
      }
     }
  return (
    <div className="min-h-screen text-white p-6 md:p-12 mt-28" >
      <form className="max-w-4xl mx-auto mb-40">
        <Title
          heading="Create In-Context Image"
          description="Upload your model and product images to generate stunning UGC, short-form videos and social media posts."
        />
        <div className="flex gap-20 max-sm:flex-col items-start justify-between">
          <div className="flex flex-col w-full sm:max-w-60 gap-8 mt-8 mb-12">
            <UploadZone label="product image" file={} onClear={} onChange={}/>
          <div>
            <p>Right col</p>
          </div>
          
        </div>
        </div>
        
      </form>
    </div>
  )
}

export default Generator
