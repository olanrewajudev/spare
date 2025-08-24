
import { useRef } from 'react'

type pinsProps = string[]

type componentProps = {
  pins: pinsProps
  setPins: (values: pinsProps) => void 
  className?: string 
}

export default function PinForm({pins, setPins, className}: componentProps) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleInputChange = (index: number, value: string) => {
    const newpins = [...pins];
    newpins[index] = value;

    if (index < (pins.length - 1) && value !== '') {
      inputRefs.current[index + 1]?.focus()
    }

    setPins(newpins);
  };

  const handleInputBackspace = (index: number, event: any) => {
    if (event.key === 'Backspace' && index > 0 && pins[index] === '') {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event: any) => {
    event.preventDefault();
    const pastedText = event.clipboardData.getData('text/plain').slice(0, 6);
    const newpins = pastedText.split('').concat(pins).slice(0, pins.length);
    setPins(newpins);

    for (let i = 0; i < newpins.length; i++) {
      if (newpins[i]) {
        if (inputRefs.current[i]) {
          inputRefs.current[i]!.value = newpins[i];
        }
        if (i < (pins.length + 1)) {
          inputRefs.current[i + 1]?.focus();
        }
      }
    }
  };



  return (
    <div>
      <div className='flex items-center justify-center gap-1'>
        {pins.map((part, index) => (
          <input
            key={index}
            type="password"
            maxLength={1}
            placeholder='0'
            autoCapitalize="false"
            autoComplete="false"
            className={`border border-purple/30 size-[3rem] md:size-[4rem] lg:size-[5rem] outline-none text-4xl lg:text-5xl text-primary rounded-lg py-2.5 px-3 !text-center ${className}`}
            value={part}
            onChange={(e) => handleInputChange(index, e.target.value)}
            onKeyDown={(e) => handleInputBackspace(index, e)}
            ref={(input) => { inputRefs.current[index] = input; }}
            onPaste={(e) => handlePaste(e)}
          />
        ))}
      </div>
    </div>
  )
}

