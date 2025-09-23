'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

const schema = z.object({
  title: z.string().min(3).max(100),
  characters: z.string().regex(/^\d+-\d+-\d+-\d+-\d+$/, {
  }),
})

type FormValues = z.infer<typeof schema>

export default function EpisodeForm() {
  const [savedOk, setSavedOk] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { title: '', characters: '' },
  })

  useEffect(() => {
    if (savedOk) {
      const t = setTimeout(() => setSavedOk(false), 2000)
      return () => clearTimeout(t)
    }
  }, [savedOk])

  const onSubmit = (values: FormValues) => {
    const existing: Array<FormValues & { id: string; createdAt: string }> =
    JSON.parse(localStorage.getItem('episodes') || '[]')

    const entry = {
      ...values,
      id: crypto.randomUUID?.() || String(Date.now()),
      createdAt: new Date().toISOString(),
    }

    localStorage.setItem('episodes', JSON.stringify([...existing, entry]))
    setSavedOk(true)
    toast.success('Episodio guardado') 

    reset()
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        <div>
          <label className="block font-medium mb-2">Título del Episodio</label>
          <input
            className="w-full p-2 border rounded"
            placeholder="Ingresa el título del episodio"
            {...register('title')}
          />
          {errors.title && (
            <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* Personajes */}
        <div>
          <label className="block font-medium mb-2">IDs de Personajes</label>
          <input
            className="w-full p-2 border rounded"
            placeholder="Ejemplo: 12-14-1-23-8"
            {...register('characters')}
          />
          <p className="text-gray-600 text-xs mt-1">
            Ingresa exactamente 5 IDs separados por guiones (-)
          </p>
          {errors.characters && (
            <p className="text-red-600 text-sm mt-1">{errors.characters.message}</p>
          )}
        </div>

        {/* Botón de envío */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-600 text-white font-bold py-2 px-6 rounded hover:bg-blue-700 disabled:bg-gray-300"
        >
          {isSubmitting ? 'Guardando...' : 'Guardar Episodio'}
        </button>

        {savedOk && (
          <div className="text-green-600 text-center">
            Episodio guardado exitosamente!!!!!!!!
          </div>
        )}
      </form>
    </div>
  )
}