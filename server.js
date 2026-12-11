const express = require("express");
const fileuploader = require("express-fileupload");
const mysql2 = require("mysql2");
const cloudinary = require("cloudinary").v2;

const app = express();
const PORT = process.env.PORT || 2005;

// Keep credentials outside source control. See .env.example.
const requiredEnv = ["DB_HOST", "DB_PORT", "DB_NAME", "DB_USER", "DB_PASSWORD",
  "CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET"];
const missingEnv = requiredEnv.filter((key) => !process.env[key]);
if (missingEnv.length) {
  console.error(`Missing required environment variables: ${missingEnv.join(", ")}`);
  process.exit(1);
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
});

app.use(express.static("public"));
app.use(fileuploader());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const mysqlServer = mysql2.createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: true } : undefined
});

mysqlServer.connect((err) => {
  if (err) {
    console.error("Database connection error:", err.message);
    return;
  }
  console.log("Connected to MySQL database.");
});

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));


app.get("/", function (req, resp) {
    let path = __dirname + "/public/index.html";
    // let path =__dirname + "/public/profileOrganizer.html";
    resp.sendFile(path);
})

app.get("/signup", function (req, resp) {
    let email = req.query.txtEmail;
    let pwd = req.query.txtPwd;
    let utype = req.query.utype;

    mysqlServer.query("insert into users(emailid,password,utype,dos,status) values(?,?,?,current_date(),?)", [email, pwd, utype, 1], function (err) {
        if (err == null) {
            resp.send("Record Saved Successfully");
        }
        else {
            resp.send(err.message);
        }
    })
})

app.get("/chk-user", function (req, resp) {
    let email = req.query.txtEmail;
    mysqlServer.query("select * from users where emailid=?", [email], function (err, jsonArray) {
        if (jsonArray.length == 1)
            resp.send("Already taken");
        else
            resp.send("Its Available...!!!!");
    })
})

app.get("/login", function (req, resp) {
    let email = req.query.logEmail;
    let pwd = req.query.logPwd;
    mysqlServer.query("select * from users where emailid=? and password=?", [email, pwd], function (err, jsonArray) {
        // resp.send(jsonArray)
        console.log(jsonArray);
        if (jsonArray.length == 1) {
            resp.send(jsonArray[0]["utype"]);
            console.log(jsonArray[0]["status"]);
        }
        else
            resp.send("incorrect");
    })

})

app.post("/signup-process-secure", async function (req, resp) {
    console.log(req.body);
    let filename = "";
    if (req.files == null) {
        filename = "nopic.jpg";
    }
    else {
        filename = req.files.profilepic.name;
        let path = __dirname + "/public/uploads/" + filename;
        console.log(path);
        req.files.profilepic.mv(path);

        await cloudinary.uploader.upload(path).then(function (result) {
            filename = result.url;
            console.log(filename);
        });
    }
    req.body.picpath = filename;

    mysqlServer.query("insert into organizers values(?,?,?,?,?,?,?,?,?,?,?,?)", [req.body.email, req.body.name, req.body.organization, req.body.num, req.body.city, req.body.address, req.body.proof, req.body.picpath, req.body.sports.toString(), req.body.prevu, req.body.exp, req.body.link], function (err) {
        if (err == null)
            resp.send("RECORD SENT SUCCESSFULLY....");
        else
            resp.send(err.message);

    })
})

app.get("/fetch-user",function(req,resp)
{
    let email=req.query.email;
    mysqlServer.query("select * from organizers where emailid=?",[email],function(err,jsonArray)
    {
        if(err!=null)
        {
            resp.send(err.message);
        }
        else
            resp.send(jsonArray);
    })

}) 

app.post("/signup-update", async function (req, resp) {
    // console.log(req.files.profilepic.name); 

    let filename = req.body.profilepic;

    filename = req.files.profilepic.name;
    let path = __dirname + "/public/uploads/" + filename;
    console.log(path);
    req.files.profilepic.mv(path); 

    await cloudinary.uploader.upload(path).then(function (result) {
        filename = result.url;
        console.log(filename);
    });

    req.body.picpath = filename;

    mysqlServer.query("update organizers set name=?,organization=?,contact=?,city=?,address=?,proof=?,ppic=?,sport=?,prev=?,exp=?,link=? where emailid=?", [req.body.name, req.body.organization, req.body.num, req.body.city, req.body.address, req.body.proof, req.body.picpath, req.body.sports, req.body.prevu, req.body.exp, req.body.link, req.body.email], function (err) {
        if (err == null)
            resp.send("Record Updated Successfully");
        else
            resp.send(err.message);

    })
})

app.post("/publish", async function (req, resp) {
    console.log(req.body);
    let filename = "";
    if (req.files == null) {
        filename = "nopic.jpg";
    }
    else {
        filename = req.files.ppic.name;
        let path = __dirname + "/public/uploads/" + filename;
        console.log(path);
        req.files.ppic.mv(path);

        await cloudinary.uploader.upload(path).then(function (result) {
            filename = result.url;
            console.log(filename);
        });
    }
    req.body.picpath = filename;

    mysqlServer.query("insert into tournaments values(?,?,?,?,?,?,?,?,?,?,?)", [null,req.body.email, req.body.game, req.body.title, req.body.city, req.body.loc, req.body.picpath, req.body.fee, req.body.date,req.body.prize, req.body.info], function (err) {
        if (err == null)
            resp.send("RECORD SENT SUCCESSFULLY....");
        else
            resp.send(err.message);

    })
})


app.get("/fetch-all-users",function(req,resp)
{
    let city=req.query.city;
    let game=req.query.game;
    mysqlServer.query("select * from tournaments where city=? and game=?",[city,game],function(err,jsonArray)
    {
        if(err!=null)
        {
            resp.send(err.message);
        }
        else
            resp.send(jsonArray);
    })

})

app.get("/fetch-all-cities",function(req,resp)
{
    
    mysqlServer.query("select distinct city from tournaments",function(err,jsonArrayC)
    {
        
        if(err!=null)
        {
            resp.send(err.message);
        }
        else
       
                resp.send(jsonArrayC);
    
    })
})

app.get("/fetch-all-games",function(req,resp)
{
    
    mysqlServer.query("select distinct game from tournaments",function(err,jsonArrayG)
    {
        
        if(err!=null)
        {
            resp.send(err.message);
        }
        else
                resp.send(jsonArrayG);
     
    })
})

app.get("/update-pwd",function(req,resp)
{
    let email=req.query.x;
    let currpwd=req.query.y;
    let newpwd=req.query.z;
    mysqlServer.query("update users set password=? where emailid=? and password=?",[newpwd,email,currpwd],function(err,result)
    {
        if(err!=null)
        {
            resp.send(err.message);
        }
        else if(result.affectedRows==1){
            resp.send("Password Updated")
        }
        else{
            resp.send("Invalid email or current password");
        }
       
    
    })
})
