import React from 'react'
import { Button, Form } from 'react-bootstrap'
import ReactStars from 'react-stars';

const FilterMovie =
 ({ setFilterTitle,
   setFilterRate,filterRate
  ,resetFilter, filterTitle,
  }) => {
  return (
    <div className='d-flex justify-content-center align-items-center gap-3 mt-4'>
      <Form>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Control
            onChange={(e) => setFilterTitle(e.target.value)}
           type="text" placeholder="Filter movie" 
           value={filterTitle}/>
        </Form.Group>
      </Form>
    
      <ReactStars
        count={5}        
        half={false}
        size={24}
        color2={'#ffd700'}
        onChange={(Rate) => 
          setFilterRate(Rate)}
          value ={filterRate}
       
      />
      <Button variant="outline-dark" onClick={resetFilter}>reset filter</Button>
    </div>
  );
}

export default FilterMovie