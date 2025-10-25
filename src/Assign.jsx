import React from "react";
import { Card, Button } from '@mui/material';
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { motion } from "framer-motion";
import 'bootstrap/dist/css/bootstrap.min.css'; // optional if you still want Bootstrap styles


function Assign() {
  const images = [
    "https://images.unsplash.com/photo-1529421308268-4e45b05e1b12?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1529421308268-4e45b05e1b12?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1529421308268-4e45b05e1b12?auto=format&fit=crop&w=500&q=80"
  ];

  return (
    <div className="container py-5">
      {/* Tabs */}
      <div className="d-flex gap-2 mb-4 p-2 bg-dark rounded-3 shadow-sm">
        <Button variant="secondary" className="px-4">About Me</Button>
        <Button variant="outline-light" className="px-4">Experiences</Button>
        <Button variant="outline-light" className="px-4">Recommended</Button>
      </div>

      {/* About Section */}
      <Card className="bg-dark text-light mb-4 shadow">
        <Card.Body>
          <p>
            Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now.
          </p>
          <p>
            I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4 year old twin daughters — Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM.
          </p>
        </Card.Body>
      </Card>

      {/* Gallery Section */}
      <Card className="bg-dark text-light shadow">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <Button variant="secondary">Gallery</Button>
            <div className="d-flex align-items-center gap-2">
              <Button variant="dark" className="d-flex align-items-center gap-2">
                <Plus size={16} /> ADD IMAGE
              </Button>
              <div className="d-flex gap-2">
                <Button variant="dark"><ArrowLeft size={16} /></Button>
                <Button variant="dark"><ArrowRight size={16} /></Button>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="row g-3">
            {images.map((img, index) => (
              <div key={index} className="col-md-4">
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="overflow-hidden rounded shadow-sm"
                >
                  <img
                    src={img}
                    alt={`gallery-${index}`}
                    className="img-fluid rounded"
                  />
                </motion.div>
              </div>
            ))}
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Assign;
