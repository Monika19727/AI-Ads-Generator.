import type { uploadZoneProps } from "../types"
import { XIcon ,UploadIcon} from "lucide-react"


const UploadZone=({label,file,onClear,onChange}:uploadZoneProps) =>{
  return (
    <div className="relative group">
      <div className={`relative h-64 
        rounded-2xl border-2 border-dashed transaction-all duration-300 
        flex flex-col items-center justify-center bg-white/2 p-6 ${file ? 'border-violet-600/50 bg-violet-500/5' :
         'border-white/10 hover:border-voilet-500/30 hover:bg-white/5'}`}/>
{file?(
    <>
    <img src={URL.createObjectURL(file)} alt="preview" className="absolute inset-0 w-full h-full object-cover rounded-2xl opacity-60"  />
    <div>
        <button type="button" onClick={onClear} className="p-2 rounded-full bg-white/10 hover:bg-red-500/20 text-white hover:text-red-400 transition-colors">
            <XIcon className="w-6 h-6"/>
        </button>
    </div>
    <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-md p-3 rounded-lg border border-white/10">
        <p className="text-sm font-medium truncate">{file.name}</p>
    </div>
    </>
):(
    <>
    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
        <UploadIcon className="w-8 h-8 text-grey-400 group-hover:text-voilet-400 transition-colors"/>

    </div>
    <h3 className="text-lg font-semibold text-center">{label}</h3>
    <p className="text-gray-500 text-center">Drag and drop or click to upload</p>
    <input type="file" accept="image/*" onChange={onChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"/>
    </>
)}
    </div>
  )
}

export default UploadZone
