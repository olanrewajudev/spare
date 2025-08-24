

import { Visibility, VisibilityOff } from '@mui/icons-material';
import { Checkbox, FormControl, FormControlLabel, FormHelperText, IconButton, InputAdornment, InputLabel, MenuItem, OutlinedInput, Select } from '@mui/material'
import React from 'react'
import PhoneSelector from './PhoneSelector';

type componentProps = {
  onChange?: (value?: any) => void
  content?: string
  maxLength?: any
  setup?: (value: any) => void
  formtype?: 'text' | 'checkbox' | 'select' | 'textarea' | 'password' | 'phone' | 'number'
  isError?: any
  label?: string
  title?: string
  phoneError?: string
  placeholder?: string
  children?: React.ReactNode
  name?: string
  className?: string
  value?: any
  onClick?: () => void
  height?: string
}

export default function Forminput({ onChange, content, maxLength, setup, formtype = "text", isError, label, phoneError, placeholder, className, children, name, value, onClick, height = "h-[14rem]" }: componentProps, ...refs: any[]) {
  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event: any) => {
    event.preventDefault();
  };

  return (
    <div className='mb-3'>
      <div className="">{content}</div>
      <div>
        <FormControl fullWidth error={isError}>
          {formtype === 'checkbox' && <FormControlLabel name={name} value={value} checked={value} onChange={onChange} control={<Checkbox />} label={placeholder} />}
          {label && <InputLabel className='bg-white py-1 px-4' htmlFor="component-outlined">{label}</InputLabel>}
          {formtype === 'select' &&
            <>
              <Select
                labelId="demo-simple-select-label"
                name={name} value={value} onChange={onChange}
              >
                <MenuItem value={''}>--Select--</MenuItem>
                {children}
              </Select>
            </>}
          {formtype === 'text' &&
            <OutlinedInput name={name} value={value} onChange={onChange} onClick={onClick} {...refs} />}

          {formtype === 'textarea' && <textarea maxLength={maxLength} className={`border ${isError ? 'border-red-600' : 'border-zinc-400'} rounded-lg resize-none ${height} p-3`} name={name} value={value} onChange={onChange} placeholder={placeholder} />}
          {formtype === 'password' &&
            <>
              <OutlinedInput
                name={name} value={value} onChange={onChange}
                type={showPassword ? 'text' : 'password'}
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
              />
            </>}
          {isError && <FormHelperText>{isError}</FormHelperText>}
        </FormControl>
      </div>
      {formtype === 'phone' &&
        <div className='relative -mt-5'>
          <div className={`flex items-center border ${phoneError ? 'border-red-600' : 'border-zinc-400'} rounded-md`}>
            <div className='w-1/5'>
              <PhoneSelector
                title=""
                setup={setup ? setup : () => {}}
                defaultValue='+234'
              />
            </div>
            <div className='w-full'>
              <input name={name} value={value} onChange={onChange} type="number" className="w-full p-3 rounded-md" placeholder='Enter phone number' />
            </div>
          </div>
          {phoneError && <div className="absolute -bottom-4 font-medium left-0 text-xs text-red-600 ml-4">{phoneError}</div>}
        </div>
      }
    </div>
  )
}