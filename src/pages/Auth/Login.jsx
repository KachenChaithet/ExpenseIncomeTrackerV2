// Login.jsx
import AuthLayout from "../../components/layouts/AuthLayout"
import { SignIn } from "@clerk/clerk-react"

const Login = () => {
  return (
    <AuthLayout>
      <SignIn path="/login" routing="path" signUpUrl="/sign-up" />
    </AuthLayout>
  )
}

export default Login
