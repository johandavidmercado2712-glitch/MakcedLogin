"use client"
import React from 'react'
import { useForm } from "react-hook-form"


function RegisterForm() {
  const { register, handleSubmit, formState: {errors} } = useForm();


  const onSubmit = handleSubmit(data => {
    console.log(data)
  })


  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4  ">
      <div className="flex flex-col items-center mb-10 text-center">
        <h1 className="text-3xl font-bold text-slate-800 mt-3">Makced</h1>
        <p className="text-slate-600 mt-2 text-sm">Crea tu cuenta para empezar</p>
      </div>
      <form onSubmit={onSubmit} className="space-y-6">

        <div className="relative">
            <label htmlFor="username" className="block text-sm font-medium text-slate-600 mb-1.5">
              Nombre de usuario
            </label>
                <input type="text" placeholder="Nombre de usuario"
                  {... register("username", {required: {value: true, message: "Ingresa un nombre de usuario" }})} 
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition placeholder:text-gray-400"
                />
                {
                  errors.username && <span className="text-red-500 text-sm">{errors.username.message as string}</span>
                }
        </div>


        <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-600 mb-1.5">
              Correo electrónico
            </label>
                <input type="email" placeholder="tu@ejemplo.com"
                  {... register("email", {required: {value: true, message: "Ingresa un correo electrónico" }})}
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition placeholder:text-gray-400"
                />
                {
                  errors.email && <span className="text-red-500 text-sm">{errors.email.message as string}</span>
                }
        </div>

        <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-600 mb-1.5">
              Contraseña
            </label>
                <input type="password" placeholder="••••••••"
                  {... register("password", {required: {value: true, message: "Ingresa una contraseña" }})}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition placeholder:text-gray-400"
                />
                {
                  errors.password && <span className="text-red-500 text-sm">{errors.password.message as string}</span>
                }
        </div>

        <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-600 mb-1.5">
              Confirmar contraseña
            </label>
              <input type="password" placeholder="••••••••"
                {... register("confirmpassword", {required: {value: true, message: "Confirma tu contraseña" }})}
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition placeholder:text-gray-400"
              />
              {
                errors.confirmpassword && <span className="text-red-500 text-sm">{errors.confirmpassword.message as string}</span>
              }
        </div>

        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 px-6  rounded-xl  transition duraction-150 shadow-md shadow-blue-100 hover:shadow-lg hover:shadow-blue-200  text-base">
          Crear cuenta
        </button>

      </form>

    </div>
  )
}

export default RegisterForm
