import { Link } from "react-router";

function BodyRow() {
  const prevResponse = localStorage.getItem("respondent")
  const data = JSON.parse(prevResponse)
  const checkData = [data]

  if (checkData.length) {
    return data.map((user) =>
      <tr className="*:text-center">
        <td>{user.nama}</td>
        <td>{user.umur}</td>
        <td>{user.gender}</td>
        <td>{user.smoke}</td>
        <td>{user.cigs}</td>
      </tr>
    )
  } else {
    return
  }

}

function Table() {
  return (
    <>
      <div className="flex flex-col justify-center items-center w-full h-screen gap-2">
        <table className="font-sans w-1/3 border-collapse [&_th]:px-3 [&_th]:py-2 [&_td]:p-2 border">
          <thead className="bg-blue-600 text-white">
            <tr className="border border-black">
              <th>Nama</th>
              <th>Umur</th>
              <th>Jenis Kelamin</th>
              <th>Perokok</th>
              <th>Jenis Rokok</th>
            </tr>
          </thead>
          <tbody>
            {BodyRow()}
          </tbody>
        </table>
        <div>
          <Link to="/" className="text-blue-600 underline">Back to Form</Link>
        </div>
      </div>
    </>
  )
}

export default Table