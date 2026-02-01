import React from 'react'
import Card from './components/card' 



const App = () => {
   
const jobOpenings = [
  {
    logoBrand: "https://th.bing.com/th/id/R.afd0abffc72b29380e89f04333ecdaef?rik=kdpB1Tuwo3jB1Q&pid=ImgRaw&r=0",
    companyName: "Google",
    dayPosted: "3 days ago",
    position: "Senior Software Engineer",
    tag1: "Full Time",
    tag2: "Onsite",
    payPerHour: "$120/hr",
    location: "Mumbai, India"
  },
  {
    logoBrand: "https://pngimg.com/uploads/amazon/amazon_PNG5.png",
    companyName: "Amazon",
    dayPosted: "1 week ago",
    position: "Mid-Level Backend Developer",
    tag1: "Full Time",
    tag2: "Hybrid",
    payPerHour: "$95/hr",
    location: "Bangalore, India"
  },
  {
    logoBrand: "https://pngimg.com/uploads/meta/meta_PNG12.png",
    companyName: "Meta (Facebook)",
    dayPosted: "5 days ago",
    position: "Senior Frontend Engineer",
    tag1: "Remote",
    tag2: "Full Time",
    payPerHour: "$110/hr",
    location: "Hyderabad, India"
  },
  {
    logoBrand: "https://thenewsmen.co.in/public/upload/news/story_image_1731581419.jpg",
    companyName: "Apple",
    dayPosted: "2 days ago",
    position: "iOS Engineer",
    tag1: "Full Time",
    tag2: "Onsite",
    payPerHour: "$105/hr",
    location: "Chennai, India"
  },
  {
    logoBrand: "https://tse4.mm.bing.net/th/id/OIP.ahoKTrao5wh2CKafZfeHSQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Netflix",
    dayPosted: "4 days ago",
    position: "Senior Platform Engineer",
    tag1: "Contract",
    tag2: "Remote",
    payPerHour: "$130/hr",
    location: "Pune, India"
  },
  {
    logoBrand: "https://th.bing.com/th/id/R.fb08bdfb1a074b958e8bf6d5a8d725b1?rik=aLXGDL61WxPnLA&riu=http%3a%2f%2flofrev.net%2fwp-content%2fphotos%2f2016%2f06%2fmicrosoft-logo-1.jpg&ehk=uln1ZEeNVGfPyc9EBR%2fb38Pk1oqNNnjEen%2fJ1k%2f8LLY%3d&risl=&pid=ImgRaw&r=0",
    companyName: "Microsoft",
    dayPosted: "1 day ago",
    position: "Cloud Solutions Architect",
    tag1: "Full Time",
    tag2: "Hybrid",
    payPerHour: "$115/hr",
    location: "Noida, India"
  },
  {
    logoBrand: "https://logowik.com/content/uploads/images/t_tesla-red4811.jpg",
    companyName: "Tesla",
    dayPosted: "6 days ago",
    position: "Software Engineer – AI Systems",
    tag1: "Full Time",
    tag2: "Onsite",
    payPerHour: "$125/hr",
    location: "Gurgaon, India"
  },
  {
    logoBrand: "https://cdn.arstechnica.net/wp-content/uploads/2023/05/ibm_cloud_hero_2-800x450.jpg",
    companyName: "IBM",
    dayPosted: "1 week ago",
    position: "Data Engineer",
    tag1: "Part Time",
    tag2: "Remote",
    payPerHour: "$85/hr",
    location: "Kolkata, India"
  },
  {
    logoBrand: "https://image.news.livedoor.com/newsimage/stf/5/5/55d4e_1223_74037b05b4ebddda18416bf3d4683a2a-sq.jpg",
    companyName: "Adobe",
    dayPosted: "3 days ago",
    position: "Senior UI Engineer",
    tag1: "Full Time",
    tag2: "Hybrid",
    payPerHour: "$100/hr",
    location: "Jaipur, India"
  },
  {
    logoBrand: "https://tse3.mm.bing.net/th/id/OIP.jdQ0-zCqys8HUsVr1-EE6AHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Oracle",
    dayPosted: "2 weeks ago",
    position: "Database Performance Engineer",
    tag1: "Full Time",
    tag2: "Onsite",
    payPerHour: "$90/hr",
    location: "Ahmedabad, India"
  }
];


  return (
    <div className="parent">
     {jobOpenings.map(function(elem){
       
       return <Card 
       
       company={elem.companyName} 
       post={elem.dayPosted}
       position={elem.position} 
       tag1={elem.tag1}
       tag2={elem.tag2}
       payPerHour={elem.payPerHour}
       location={elem.location}
       logoBrand={elem.logoBrand}
      />
       
     })}
    
   </div>
  )
}

export default App