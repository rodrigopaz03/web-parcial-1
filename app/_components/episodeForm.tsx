'use client'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

const formSchema = z.object({
  title: z.string().min(6, 'Mínimo 6 caracteres'),
  // 5 IDs numéricos separados por guiones: 12-14-1-23-8
  characters: z
    .string()
    .regex(/^\d+(-\d+){4}$/, 'Debes ingresar 5 IDs separados por guiones (-)'),
})

type FormValues = z.infer<typeof formSchema>

export default function EpisodeForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: '', characters: '' },
  })

  const onSubmit = (values: FormValues) => {
    const stored: Array<FormValues & { id: string; createdAt: string }> =
      JSON.parse(localStorage.getItem('episodes') || '[]')

    const entry = {
      ...values,
      id: crypto.randomUUID?.() || String(Date.now()),
      createdAt: new Date().toISOString(),
    }

    localStorage.setItem('episodes', JSON.stringify([...stored, entry]))
    window.dispatchEvent(new Event('episodes:changed'))
    toast.success('Episodio guardado')
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Título</label>
        <input
          className="w-full border rounded px-3 py-2"
          placeholder="Ej: Pickle Rick"
          {...register('title')}
        />
        {errors.title && (
          <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Personajes (IDs)</label>
        <input
          className="w-full border rounded px-3 py-2"
          placeholder="12-14-1-23-8"
          {...register('characters')}
        />
        {errors.characters && (
          <p className="text-red-600 text-sm mt-1">{errors.characters.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-white rounded px-4 py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-60"
      >
        {isSubmitting ? 'Guardando…' : 'Guardar'}
      </button>
    </form>
  )
}
