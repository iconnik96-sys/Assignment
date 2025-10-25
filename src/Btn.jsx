import React, { useState } from "react";
import { Card, CardContent, Button } from "@mui/material";

const tabs = ["About Me", "Experiences", "Recommended"];

function Tabs1() {
  const [activeTab, setActiveTab] = useState("About Me");

  return (
    <div className=" text-center rounded-4 " style={{ padding:"60px" ,background:"#363c43", width:"700px" ,margin:"0 auto"}}>
 
      <div  style={{ display: "flex", gap: "30px",margin:'0 auto', width:'500px', marginBottom:"30px"
   
}}>
        {tabs.map((tab) => (
          <Button
            key={tab}
            variant={activeTab === tab ? "contained" : "outlined"}
            color="secondary"
            onClick={() => setActiveTab(tab)}
            style={{margin:"0 auto" ,width:""}}
          >
            {tab}
          </Button>
          
        ))}
      </div>

      
      <div>
        <Card
        sx={{
          color: "white",
          borderRadius: "1rem",
          overflow: "hidden",
          maxWidth: "700px",
          background:"#363c43",
          margin: "0 auto",
        }}
      >
        <CardContent>
          {/* paragraph */}
          <p style={{ lineHeight: "1.6rem" }}>  
                      Hello! I'm Dave, your sales rep here from Salesforce. I've been
                      working at this awesome company for 3 years now.
                      I was born and raised in Albany, NY& have been living in Santa
                      Carla for the past 10 years my wife Tiffany and my 4 year old twin
                      daughters- Emma and Ella. Both of them are just starting school,
                      so my calender is usually blocked between 9-10 AM. This is a.
                      ..
          </p>
        </CardContent>

        
      </Card>
      
      </div>

      
    </div>
  );
}

export default Tabs1;
