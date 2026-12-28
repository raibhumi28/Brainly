
import '../App.css'
import { Button } from '../components/button'
import { PlusIcon } from '../icons/PlusIcon'
import { ShareIcon } from '../icons/ShareIcon'
import { Card } from '../components/card'
import { CreateContentModal } from '../components/CreateContentModal'
import { useEffect, useState } from 'react'
import { Sidebar } from '../components/sidebar'
import { useContent } from '../hooks/useContent'
import axios from 'axios'
import { BACKEND_URL } from '../config'

function Dashboard() {
  const [modalOpen , setModalOpen] = useState(false);
  const {contents , refresh} = useContent();

  useEffect(() => {
    refresh();
  } , [modalOpen])

  return <div>
   <Sidebar/>

  <div className="p-4 ml-72 min-h-screen bg-gray-100 border-2 ">
    <CreateContentModal open = {modalOpen} onClose={() => {
      setModalOpen(false);
    }} />

    <div className="flex justify-end gap-4">
      <Button onClick={async() => {
        const response = axios.post(`${BACKEND_URL}/api/v1/brain/share`,{
            share : true
        },{
            headers : {
                "Authorization" : localStorage.getItem("token")
            }
        } );
        
         
      }} startIcon={<ShareIcon size = "lg"/>} size = "sm" variant="secondary" text="Share Brain"/>
      <Button  onClick={() => {
        setModalOpen(true)
      }} startIcon={<PlusIcon size = "lg"/>} size="sm" variant="primary" text="Add Content"/>
    </div>


     <div className="flex gap-4 flex-wrap">

        {contents.map(({type ,link,title}) => <Card 
        type = {type} 
        link ={link}
       title={title} />)}

    

       

       
       </div>
     </div>
  </div>
}

export default Dashboard
