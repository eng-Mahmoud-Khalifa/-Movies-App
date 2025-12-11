
import reviews from "@/data/reviews";

export async function GET(req ,{params}){
  
    const {id}=await params
      console.log(id);
      const myRev=reviews.find(rev=>{

        return +rev.id===+id})
    return new Response(JSON.stringify(myRev),{status:200})
}

export async function DELETE(req,{params}){
     const {id}=await params
    const idx=reviews.findIndex(rev=>+rev.id===+id)
    reviews.splice(idx,1)
    return new Response(JSON.stringify(reviews),{status:200})
}

export async function PATCH(req,{params}){
     const {id}= params;
     const newData=await req.json()
    const idx=reviews.findIndex(rev=>+rev.id===+id)
    reviews.splice(idx,1,{...newData,id:+id})
    
    return new Response(JSON.stringify(reviews),{status:200})
}