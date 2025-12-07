import Card from "./components/Card"
import User from "./components/User"


const App = () => {

const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "New York"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "10 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Los Angeles"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "3 weeks ago",
    post: "Cloud Support Associate",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: "Chicago"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "2 weeks ago",
    post: "Backend Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Houston"
  },
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "10 weeks ago",
    post: "Site Reliability Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$100/hr",
    location: "Phoenix"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "Azure DevOps Engineer",
    tag1: "Full Time",
    tag2: "Intermediate Level",
    pay: "$70/hr",
    location: "Philadelphia"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "4 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$60/hr",
    location: "San Diego"
  },
  {
    brandLogo: "https://logo.clearbit.com/openai.com",
    companyName: "OpenAI",
    datePosted: "6 weeks ago",
    post: "Machine Learning Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Dallas"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    datePosted: "2 days ago",
    post: "AI Research Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$140/hr",
    location: "San Francisco"
  },
  {
    brandLogo: "data:image/png;base64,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",
    companyName: "IBM",
    datePosted: "8 weeks ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Intermediate Level",
    pay: "$65/hr",
    location: "Miami"
  }
];


  return (
    <div className='parent min-h-screen w-full flex flex-wrap gap-5  p-9  bg-black '>
       
     {jobOpenings.map((elem)=>{
      return  <Card company={elem.companyName} datePosted={elem.datePosted} post={elem.post}
      tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} brandLogo={elem.brandLogo}
      />
     })}
 
    </div>
  )
}

export default App