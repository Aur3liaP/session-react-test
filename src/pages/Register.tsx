import { useForm, useWatch } from "react-hook-form";
import { useNavigate } from "react-router";
import {useMutation} from '@tanstack/react-query'

type FormData = {
  password: string;
  email: string;
  confirmPassword: string;
};

type ResponseType = {
  body : FormData,
  status : number
};

export default function Register() {
const navigate = useNavigate()

  const {
    handleSubmit,
    register,
    control,
    formState: { errors },
  } = useForm<FormData>({
    mode: "onBlur"
  })

  const password = useWatch({
    control,
    name: "password",
    defaultValue: "",
  })
    const confirmPassword = useWatch({
    control,
    name: "confirmPassword",
    defaultValue: "",
  })

  const hasMinLength = password.length >= 8;
  const hasLetter = /[A-Za-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const identicalPassword = password != "" && password === confirmPassword;

  async function registerUser(body :FormData) {
    try {
      console.log(body)
      return {status :201, body} //mettre fetch ici
    } catch (error) {
      console.log(error)
      return {status: 500, body}
    }
  }

  // methods PUT, PATCH, POST ...
  const addUser = useMutation({
    mutationFn: (body : FormData) => registerUser(body),
    mutationKey: ["register user"],
    onError: () => {
      
      console.log("ça marche paaas")
    },
    onSuccess: (responseFromServer: ResponseType) => {
      if(responseFromServer.status === 201) {
        navigate("/login")
      }
    }
  })

  function handleClick(datas :FormData) {
    if (identicalPassword) {
      console.log("datas envoyées : " + datas)
    } else {
      console.log("ça marche paaas")
    }
    addUser.mutate(datas)  // send http request
    // response serveur
    // if ok =< redirection signin
    // else -> alert (ex : email exist already)
  }

  return (
    <div className="min-h-screen flex justify-center items-center ">
      <form onSubmit={handleSubmit(handleClick)}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 ">
          <h3 className="text-black text-xl text-center py-2">Se connecter</h3>

          <label className="label text-gray-700">Email</label>
          <input
            type="email"
            id="email"
            {...register("email", { required: "L'email est requis", pattern: {value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Email invalide"} })}
            className="input text-gray-500"
            placeholder="test@email.com"
          />
          {errors.email && (
            <span className="text-red-600 text-xs">{errors.email.message}</span>
          )}

          <label className="label text-gray-700">Mot de passe</label>
          <input
            type="password"
            id="password"
            {...register("password", {
              required: "Le mot de passe est requis",
            })}
            className="input text-gray-500"
            placeholder="Mot de passe"
          />
          {errors.password && (
            <span className="text-red-600 text-xs">{errors.password.message}</span>
          )}

          <label className="label text-gray-700">Confirmer mot de passe</label>
          <input
            type="password"
            id="confirmPassword"
            {...register("confirmPassword", {
              required: "Veuillez confirmer votre mot de passe",
            })}
            className="input text-gray-500"
            placeholder="Confirmer mot de passe"
          />
          {errors.confirmPassword && (
            <span className="text-red-600 text-xs">{errors.confirmPassword.message}</span>
          )}

        {/* conditions mpd */}
        <div className="mt-3 flex flex-col space-y-1">
          <span className={`text-sm ${ hasMinLength ? 'text-green-600' : 'text-red-800'}`}>
            {hasMinLength ? 'O' : 'X'} 8 caractères minimum
          </span>        
          <span className={`text-sm ${hasLetter ? 'text-green-600' : 'text-red-800'}`}>
            { hasLetter ? 'O' : 'X'} 1 lettre minimum
          </span>        
          <span className={`text-sm ${hasNumber ? 'text-green-600' : 'text-red-800'}`}>
            {hasNumber ? 'O' : 'X'} 1 chiffre minimum
          </span>        
          <span className={`text-sm ${hasSpecial ? 'text-green-600' : 'text-red-800'}`}>
            {hasSpecial ? 'O' : 'X'} 1 caractère spécial minimum
          </span>        
          <span className={`text-sm ${identicalPassword ? 'text-green-600' : 'text-red-800'}`}>
            {identicalPassword ? 'O' : 'X'} Mots de passe identiques
          </span>      
        </div>

          <button className="btn btn-neutral mt-4">Se connecter</button>
        </fieldset>
      </form>
    </div>
  );
}
