import { IconsSvg } from "../../shared/IconsSvg";


const OPTIONS = [{id:1, operation:'CAJA', description:'Pagos, consignaciones y retiros de forma rápida y segura.'}, {id:2, operation:'ASESOR', description:'Asesoría personalizada sobre productos y servicios financieros.' }, ]

export default function TypeTicketPage() {

    const clickSelectedOption = (e: React.MouseEvent<HTMLButtonElement>) => {

        e.preventDefault();

        const value = e.currentTarget.value;

        alert(value)

    }

    return (
        <>
            <>
                <div className='h-screen flex justify-center items-center'>

                    <form className='w-full md:w-120 p-2'>

                        <p className="text-2xl bold text-center pb-3">Seleccione su operación</p>

                        <div className='grid grid-cols-1 w-full gap-3 p-4 shadow-md inset-shadow-sm'>

                             {
                                OPTIONS.map(item => (
                                    <div key={item.id} className="flex gap-2 items-center shadow-md p-3">
                                       
                                      <IconsSvg option={item.operation} key={item.operation} />
                                     
                                      <button onClick={clickSelectedOption} className='py-4 text-xl border-0 bg-neutral-primary-soft border border-default' value={item.operation}>{item.description}</button>
                                    
                                    </div>
                                ))
                             }
                           
                        </div>

                    </form>

                </div>

            </>

        </>
    )
}