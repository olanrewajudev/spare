import React, { useEffect, useRef } from 'react';


type componentProps = {
  children: React.ReactNode 
  closeview: () => void
}

function ModalLayout({ children, closeview }: componentProps) {
  const togref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: any) => {
      const antPickerDropdowns = document.querySelectorAll('.ant-picker-dropdown');
      const muiPopover = document.querySelector('.MuiPopover-root');
      const muiModal = document.querySelector('.MuiModal-root');

      const isClickInsideAntPicker = Array.from(antPickerDropdowns).some((dropdown) =>
        dropdown.contains(e.target)
      );

      if (
        togref.current &&
        !togref.current.contains(e.target) &&
        !isClickInsideAntPicker &&
        (!muiPopover || !muiPopover.contains(e.target)) &&
        (!muiModal || !muiModal.contains(e.target))
      ) {
        closeview();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [closeview]);

  return (
    <div className="fixed top-0 left-0 w-screen h-screen scrolls overflow-y-auto overflow-x-hidden py-20 bg-[#344054B2] backdrop-blur-sm z-30">
      <div ref={togref} className="w-fit max-w-[99%] modals mx-auto relative">
        <div className="relative px-2 h-fit my-auto mx-auto">
          {children}
        </div>
      </div>
    </div>
  );
}


export default ModalLayout