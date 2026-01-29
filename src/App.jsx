import './App.css';
import Card from './assets/components/Card';

const App = () => {
  const jobOpenings = [
    {
    brandlogo: "https://cdn.dribbble.com/userupload/8042382/file/still-d7480bc1d0cc72e418d20a4228c832da.png?resize=400x0",
    companyName: "Google",
    dateposted: "5 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "Mountain View, USA"
  },
  {
    brandlogo: "https://static.vecteezy.com/system/resources/thumbnails/004/201/564/small/meta-social-network-emblem-blue-stylish-letter-m-or-mobius-band-vector.jpg",
    companyName: "Meta",
    dateposted: "2 days ago",
    post: "UI/UX Designer",
    tag1: "Contract",
    tag2: "Remote",
    pay: "$65/hr",
    location: "Menlo Park, USA"
  },
  {
    brandlogo: "https://i.pinimg.com/736x/60/6b/c0/606bc0717982547e555a514b479365a0.jpg",
    companyName: "Apple",
    dateposted: "1 week ago",
    post: "Senior Graphic Designer",
    tag1: "Full Time",
    tag2: "In Office",
    pay: "$70/hr",
    location: "Cupertino, USA"
  },
  {
    brandlogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    companyName: "Amazon",
    dateposted: "3 days ago",
    post: "Junior UI/UX Designer",
    tag1: "Full Time",
    tag2: "Entry Level",
    pay: "$45/hr",
    location: "Seattle, USA"
  },
  {
    brandlogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
    companyName: "Netflix",
    dateposted: "6 days ago",
    post: "Product UI/UX Designer",
    tag1: "Contract",
    tag2: "Remote",
    pay: "$80/hr",
    location: "Los Gatos, USA"
  },
  {
    brandlogo: "https://i.pinimg.com/736x/ce/af/83/ceaf8384322af790486cff176a0a2f24.jpg",
    companyName: "Microsoft",
    dateposted: "4 days ago",
    post: "Senior UX Designer",
    tag1: "Full Time",
    tag2: "Hybrid",
    pay: "$72/hr",
    location: "Redmond, USA"
  }
  ]
  return (
  <div className ='parent'>
    {jobOpenings.map(function(elem, idx){
      return <Card key ={idx} company={elem.companyName} logo={elem.brandlogo} date={elem.dateposted} place={elem.location} pay={elem.pay}
      position = {elem.post} duration ={elem.tag1} level ={elem.tag2}/>
    })}
  </div>
);
}

export default App;
