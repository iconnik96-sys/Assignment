import React from "react";
import { Card, CardContent, Button} from "@mui/material";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css"; // optional
import Tabs1 from "./Btn";
import GallerySlider from "./Slider";


function Assign() {
  

  return (

        <div style={{
          height:"1000px"
        }
        }>
    <Tabs1/>
    <GallerySlider/>

    </div>
  );
}

export default Assign;
