import os,json,re,sqlite3
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
root=Path(__file__).resolve().parent
os.umask(0o077)
db=root/'contact.sqlite'
with sqlite3.connect(db) as conn:
 conn.execute("CREATE TABLE IF NOT EXISTS messages(received DEFAULT CURRENT_TIMESTAMP,name,email,message)")
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kw):
  super().__init__(*args,directory=str(root/'havenly'),**kw)
 def do_POST(self):
  if self.path!='/api/contact':return self.send_error(404)
  if self.headers.get_content_type()!='application/json':return self.send_error(415)
  try:
   n=int(self.headers.get('Content-Length','0'))
   if not 0<n<=32000:raise ValueError
   data=json.loads(self.rfile.read(n))
   name,email,msg=[data[k].strip() for k in ('Name','Email','Message')]
   if not 0<len(name)<=100 or not 0<len(msg)<=5000 or len(email)>254 or not re.fullmatch(r'[^@\s]+@[^@\s]+',email):raise ValueError
  except (ValueError,KeyError,TypeError,AttributeError):return self.send_error(400)
  try:
   with sqlite3.connect(db) as c:
    c.execute('INSERT INTO messages(name,email,message) VALUES(?,?,?)',(name,email,msg))
  except sqlite3.Error:return self.send_error(503)
  self.send_response(201)
  self.end_headers()
ThreadingHTTPServer(('0.0.0.0',3000),Handler).serve_forever()
