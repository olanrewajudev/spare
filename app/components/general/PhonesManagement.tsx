
import type { phoneProps } from 'global'
import SinglePhone from './SinglePhone'

type componentProps = {
    AddNumbers: () => void 
    phones: phoneProps[]
    setPhones: (values: phoneProps[]) => void
}

export default function PhonesManagement({AddNumbers, phones, setPhones}: componentProps) {


    return (
        <div>
            <div>
                {phones.map((item: any, index: any) => (
                    <SinglePhone key={index} item={item} formid={index} phones={phones} setPhones={setPhones} />
                ))}
            </div>
            <div
                onClick={AddNumbers}
                className="cursor-pointer text-purple font-medium">Add another business number</div>
        </div>
    )
}
