import { startTransition, useActionState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { bookingSchema } from '../bookingSchema.js'
import { sendBooking } from '../api.js'
import GuestsStepper from './GuestsStepper.jsx'

const defaultValues = {
  name: '',
  phone: '',
  date: '',
  time: '',
  guests: 2,
  comment: '',
}

export default function BookingForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    setFocus,
    getValues,
    trigger,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: zodResolver(bookingSchema),
    mode: 'onTouched',
  })
  const comment = useWatch({ control, name: 'comment' })
  const [result, dispatch, isPending] = useActionState(
    async (_previous, booking) => {
      if (booking === null) return null
      const response = await sendBooking(booking)
      if (response.ok) startTransition(() => reset())
      return response
    },
    null,
  )
  function onValid(data) {
    if (isPending) return
    startTransition(() => dispatch(data))
  }
  function handleReset() {
    setFocus('name')
    reset()
    startTransition(() => dispatch(null))
  }
  function handleKeyDown(event) {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      event.currentTarget.requestSubmit()
    }
  }
  const fields = [
    { name: 'name', label: "Ім'я", type: 'text', autoComplete: 'name' },
    {
      name: 'phone',
      label: 'Телефон',
      type: 'tel',
      autoComplete: 'tel',
      placeholder: '+380671234567',
    },
    { name: 'date', label: 'Дата', type: 'date' },
    { name: 'time', label: 'Час', type: 'time' },
  ]
  return (
    <form
      className="booking-form"
      noValidate
      onSubmit={handleSubmit(onValid)}
      onKeyDown={handleKeyDown}
    >
      {fields.map(({ name, label, ...attributes }) => (
        <div className="field" key={name}>
          <label>
            {label}
            <input
              {...attributes}
              {...register(
                name,
                name === 'date'
                  ? {
                      onChange: () => {
                        if (getValues('time')) void trigger('time')
                      },
                    }
                  : {},
              )}
              required
              aria-invalid={!!errors[name]}
              aria-describedby={`${name}-error`}
            />
          </label>
          <p id={`${name}-error`} className="field-error">
            {errors[name]?.message}
          </p>
        </div>
      ))}
      <Controller
        name="guests"
        control={control}
        render={({ field }) => (
          <GuestsStepper value={field.value} onChange={field.onChange} />
        )}
      />
      <p id="guests-error" className="field-error">
        {errors.guests?.message}
      </p>
      <label>
        Коментар
        <textarea
          {...register('comment')}
          maxLength={200}
          aria-invalid={!!errors.comment}
          aria-describedby="comment-counter comment-error"
        />
      </label>
      <p id="comment-counter" className="counter">
        {comment.length} / 200
      </p>
      <p id="comment-error" className="field-error">
        {errors.comment?.message}
      </p>
      <div className="actions">
        <button type="submit" aria-disabled={isPending}>
          {isPending ? 'Надсилаємо…' : 'Забронювати'}
        </button>
        <button type="button" onClick={handleReset}>
          Очистити
        </button>
      </div>
      <p
        role="status"
        className={result?.ok === false ? 'status error' : 'status'}
      >
        {result?.message}
      </p>
    </form>
  )
}
