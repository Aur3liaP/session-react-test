
export default function Login() {
  return (
    <div className="min-h-screen flex justify-center items-center ">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 ">
        <h3 className="text-black text-xl text-center py-2">Se connecter</h3>

        <label className="label text-gray-700">Email</label>
        <input type="email" className="input text-gray-500" placeholder="Email" />

        <label className="label text-gray-700">Mot de passe</label>
        <input type="password" className="input text-gray-500" placeholder="Mot de passe" />

        <button className="btn btn-neutral mt-4">Se connecter</button>
      </fieldset>
    </div>
  );
}
