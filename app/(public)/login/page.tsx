import { LoginForm } from "@/packages/molecules/login";
import { supabase } from '@/packages/supabase/src/supabase'

const Login = () => {
  return (
    <div>
      <LoginForm/>
    </div>
  );
};

export default Login;