import React from 'react'
import Card from './components/card'


const App = () => {

  const jobs = [
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
      name: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$45/hour",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
      name: "Microsoft",
      datePosted: "10 days ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$35/hour",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
      name: "Amazon",
      datePosted: "2 weeks ago",
      post: "Data Analyst",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$30/hour",
      location: "Delhi, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=meta.com&sz=128",
      name: "Meta",
      datePosted: "3 days ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$50/hour",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=netflix.com&sz=128",
      name: "Netflix",
      datePosted: "1 week ago",
      post: "UI/UX Designer",
      tag1: "Contract",
      tag2: "Mid Level",
      pay: "$40/hour",
      location: "Pune, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
      name: "Adobe",
      datePosted: "4 days ago",
      post: "Graphic Designer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$28/hour",
      location: "Jaipur, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=spotify.com&sz=128",
      name: "Spotify",
      datePosted: "10 weeks ago",
      post: "Music Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$55/hour",
      location: "Remote, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=uber.com&sz=128",
      name: "Uber",
      datePosted: "6 days ago",
      post: "Mobile App Developer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$32/hour",
      location: "Chandigarh, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=airbnb.com&sz=128",
      name: "Airbnb",
      datePosted: "2 months ago",
      post: "Product Manager",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$60/hour",
      location: "Gurgaon, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=tesla.com&sz=128",
      name: "Tesla",
      datePosted: "3 weeks ago",
      post: "Python Developer",
      tag1: "Contract",
      tag2: "Mid Level",
      pay: "$38/hour",
      location: "Ahmedabad, India"
    }
  ];

  console.log(jobs)
  return (
    <div className="parent">
      {jobs.map(function(elem){

        return <Card  brandLogo={elem.brandLogo} company={elem.name}  datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} />
      })}

    </div>
  )
}

export default App