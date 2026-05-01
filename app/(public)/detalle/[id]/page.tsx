import Link from "next/link"


type Props = {
  params: {
    id: string
  }
}
export default async function Product({params}:Props){
      const { id } = await params

    console.log('el id: ', id)
    return (
        <>
        <h1>Soy el detalle </h1>
        <div>{id}</div>
        <Link href='/'>Volver</Link>
        </>
    )
}