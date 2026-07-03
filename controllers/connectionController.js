
const createConnection = async (req, res) => {
  try {
    const {userid1,userid2} =req.body();

    const user = req.body;

    if(userid1===userid2)
        res.status(400).json({message:'A user cannot connect with themselves'});

    if(!userid2)
    res.status(400).json({ message:'toUserId is required' });

    let id1=userid1;
    let id2=userid2;

    const check= await User.find(id1&&id2)

    if(check)
    res.status(409).json({message: 'These users are already connected '});


    res.status(201).json({  status: 'success',body : user});
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong, please try again'});  }
};


const patchConnection = async (req,res) =>{

     try {

        const { userid}=req.body;
        

        //api 3 making remaining!!..


    res.status(200).json({ message: 'Not implemented yet' });
  } catch (err) {
    res.status(500).json({ message:'Something went wrong, please try again' });
  }

}


module.exports = {
  createConnection,
  patchConnection,
};