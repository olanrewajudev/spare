 

import AppointmentTable from "~/components/mechanic/AppointmentTable"

const MechSchedulePage = () => {
  return (
    <div className='w-full pb-10'>
      <div className="w-11/12 mx-auto ">
        <div className="mt-2 w-full">
          <div className="font-bold text-[1.5rem] mt-2">Schedule</div>
          <AppointmentTable dataSize={0} />
        </div>
      </div>
    </div>
  )
}

export default MechSchedulePage