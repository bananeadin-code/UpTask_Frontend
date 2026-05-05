import Logo from '@/components/Logo'
import { Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

export default function AuthLayout() {
  return (
    <>
        <div className='bg-gray-800 min-h-screen'>
            <div className='p-y-10 p-5 lg:p-0 lg:py-20 mx-auto max-w-[450px]'>
                <Logo />

                <div className='mt-10 '>
                    <Outlet />
                </div>
            </div>
        </div>

        <ToastContainer
            pauseOnHover={false}
            pauseOnFocusLoss={false}
         />        
    </>
  )
}
