# Go commands

---

go mod init
go get <package>
go mod tidy
go run main.go


# Comments
gin Engine = gin.Default() list of all routes and endpoints
gin Context = per Request toolbox handler, readin and sending incoming date net/http
* = Pointer = memory adddress where the object lives if an original exists just use it
goroutines = task in the backend.

# Go Keywords

**Package Structure**
package = declare which module it belongs too
import = import external libraries into your file 

**Declaration & DataTypes**
var = declares a variable
const = declares a constant value that can not be changes
type = creating a custom data typs is paired for instance with interface & structures
func = declare a function
interface = defines a set of method signatures that a type must implement to quality as in interface. Some kind of contract
struct = group with multiple fields paired into a single object
map = key value table similar to a dictonary map[string]int, inside is the key and outside the value
make = initialise and allocate memory for reference types
slices = resizeable list of arrays

**Control Flow**
if = running a code of block if true condition
else = running a code of block if code condition is false
for = go loop keyword 
range = keyword to step through slices, arrays and maps ans strings
switch = multiple possibilities
case = defines an option of a switch
default = fallback option of cases if all are wrong
break = existing a loop of switch earlier
continue = skipping a loop iteration and hump to the next iteration
fallthrough = running more than one cases and let it through
goto = jumping directly to a labeled point of code in tha sema func

**Functions & cleanup**
return = exiting a function and sending back a value
defer = scheduele a function right before the function arroung finishes to not forget cleanup

**Concurrency**
go = goroutine function running in the background
chan = creating a channel a save pipe to send data to different foroutines
select = switch statements for channels and goroutines who sends data