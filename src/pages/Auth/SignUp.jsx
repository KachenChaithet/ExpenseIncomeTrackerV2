// SignUp.jsx
import { SignUp } from "@clerk/clerk-react"
import AuthLayout from "../../components/layouts/AuthLayout"

const SignUpPage = () => {
  return (
    <AuthLayout>
      <SignUp path="/sign-up" routing="path" signInUrl="/login" />;

    </AuthLayout>
  )
}

export default SignUpPage
