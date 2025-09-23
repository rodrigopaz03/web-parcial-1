'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { useFieldArray } from 'react-hook-form'

const schema = z.object({
  title: z.string().min(3).max(100),
  characters: z.array(z.object({
    name: z.string(),
    air_date: z.string(),
  })),
})

type FormValues = z.infer<typeof schema>

export default function UserForm() {
  const [savedOk, setSavedOk] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    control,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { title: '', characters: [] },
  })

  useEffect(() => {
    if (savedOk) {
      const t = setTimeout(() => setSavedOk(false), 2000)
      return () => clearTimeout(t)
    }
  }, [savedOk])

  const onSubmit = (values: FormValues) => {
    const existing: Array<FormValues & { id: string; createdAt: string }> =
    JSON.parse(localStorage.getItem('registrations') || '[]')

    const entry = {
      ...values,
      id: crypto.randomUUID?.() || String(Date.now()),
      createdAt: new Date().toISOString(),
    }

    localStorage.setItem('registrations', JSON.stringify([...existing, entry]))

    // feedback
    setSavedOk(true)
    toast.success('Registro guardado') 

    reset()
  }
    
    const { fields, append, remove } = useFieldArray({
      control,
      name: 'characters',
    })
    

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
      {/* Nombre */}
      <div>
        <label className="block font-medium">Nombre</label>
        <input
          className="w-full p-2 border rounded"
          placeholder="Titulo del episodio"
          {...register('title')}
        />
        {errors.title && (
          <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

        {/* Characters */}
        <div>
          <label className="block font-medium">Personajes</label>
          <button
            type="button"
            onClick={() => append({ name: '', air_date: '' })}
            className="bg-blue-600"
          >
            Agregar personaje
          </button>
          {fields.map((field, index) => (
            <div key={field.id} className="flex space-x-2">
              <input
                className="w-full p-2 border rounded"
                placeholder="Nombre del personaje"
                {...register(`characters.${index}.name`)}
              />
              <input
                className="w-full p-2 border rounded"
                placeholder="Fecha de aire"
                {...register(`characters.${index}.air_date`)}
              />
              <button
                type="button"
                onClick={() => remove(index)}
                className="bg-red-500"
              >
                Eliminar
              </button>
            </div>
          ))}
          {errors.characters && (
            <p className="text-red-600 text-sm mt-1">{errors.characters.message}</p>
          )}
        </div>
      </form>
  )
}