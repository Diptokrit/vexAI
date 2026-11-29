import { signInWithPopup } from "firebase/auth"
import { auth, googleProvider } from "../utils/firebase"

function App() {

  const googleLogin = async ()=>{
    const data = await signInWithPopup(auth,googleProvider)
    console.log(data)
  }

  return (
    <div className='w-full h-screen bg-black flex items-center justify-center'>
      <button className='w-[200px] h-24 bg-white text-black' onClick={googleLogin}>
        Continue with Google
      </button>
    </div>
  )
}

export default App