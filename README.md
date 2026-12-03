# DevOps Learning Journal

## Day 1: Introduction to DevOps

### What is DevOps?
DevOps combines practices, collaboration, and automation
to help teams deliver and maintain software reliably.

### Why do we need DevOps?
- To reduce manual work.
- To make software delivery more reliable.
- To identify problems earlier.
- To improve collaboration between development and operations.
- To monitor applications after deployment.

### My full-stack application
- Frontend: React
- Backend: Node.js and Express || Java and Springboot
- Database: PostgreSQL

### Software delivery journey
1. Write code.
2. Test the application.
3. Build the application.
4. Deploy it.
5. Monitor it.
6. Fix problems and improve the application.

### What I learned
DevOps is not a single tool. It is a way of improving
the process of building, delivering, and maintaining software.

## Day 2: Programs and Processes

### What is an operating system?
An operating system manages computer resources and provides
services that applications need to run.

### Program vs. Process
A program contains instructions.
A process is a running instance of a program.

### What I practised
- Created a JavaScript program that keeps running.
- Started the program using Node.js.
- Retrieved its Process ID using process.pid.
- Inspected the running process using PowerShell.
- Used Get-Process to inspect process information.
- Used Get-CimInstance to identify a process by its command line.
- Stopped the process using Ctrl+C.
- Verified that the process was no longer running.

### Key takeaway
A running application is managed by the operating system
as one or more processes. Process inspection helps us
investigate application behavior.

## Day 2.2: CPU and Memory Monitoring

### Concepts learned
- CPU executes program instructions.
- Memory holds data used by running applications.
- Node.js provides process.memoryUsage().
- heapUsed measures JavaScript heap memory in use.
- rss reports resident memory occupied by the process.
- PowerShell Get-Process provides process information.
- CPU in Get-Process represents cumulative CPU time in seconds.

### Practical work
- Created a Node.js resource-monitoring program.
- Observed memory usage over time.
- Retrieved the process ID.
- Inspected the same process using PowerShell.
- Compared Node.js memory readings with Windows process information.

### Key takeaway
Resource measurements help investigate application performance,
but individual readings do not necessarily identify the root cause
of a performance problem.

## Day 3: Networking Fundamentals

### What is networking?
Networking allows computers and devices to communicate and exchange information.

### What is an IP address?
An IP address identifies a network interface for communication using the Internet Protocol.

Example: `192.168.1.10`

### What is localhost?
Localhost refers to the computer making the request.

Common loopback addresses:
- IPv4: `127.0.0.1`
- IPv6: `::1`

### Practical exercises
- Used `ipconfig` to inspect network configuration.
- Identified the computer's IPv4 address.
- Used `ping 127.0.0.1` to test loopback communication.
- Used `ping localhost` to observe hostname resolution.

### Key takeaways
- IP addresses help identify network interfaces.
- Localhost refers to the current computer.
- Different devices have their own localhost.
- Ping uses ICMP and does not verify HTTP application health.

### What I learned
I understood how computers identify themselves for network communication and how localhost allows an application to communicate with the same computer.

## Day 4: Ports and Client-Server Communication

### What is a port?
A port is a logical communication endpoint identified by
a number. It helps the operating system deliver network
traffic to the appropriate application endpoint.

### Common ports
- 80: HTTP
- 443: HTTPS
- 3000: Common Node.js development port
- 5432: PostgreSQL
- 6379: Redis
- 8080: Common Spring Boot development port

### Client-server communication
A client sends an HTTP request to a server.
The server processes the request and sends an HTTP response.

### What happens with app.listen(3000)?
It starts the HTTP server listening on port 3000.

### Practical exercises
- Created an HTTP server using Node.js built-in HTTP module.
- Started the server on 127.0.0.1:3200.
- Sent an HTTP request using Invoke-RestMethod.
- Inspected the listening port using Get-NetTCPConnection.
- Identified the process using its PID.
- Tested TCP connectivity using Test-NetConnection.
- Stopped the server and verified that the port was no longer listening.

### Key takeaways
- IP addresses identify network interfaces.
- Ports identify communication endpoints.
- Multiple applications can use different ports on the same computer.
- A running process does not necessarily mean a port is listening.
- TCP connectivity and HTTP application health are different checks.

## Day 5: TCP and UDP

### What is TCP?
TCP stands for Transmission Control Protocol.

TCP is a connection-oriented transport protocol that
provides reliable and ordered delivery of data.

### TCP three-way handshake
1. SYN
2. SYN-ACK
3. ACK

### What is UDP?
UDP stands for User Datagram Protocol.

UDP is a connectionless transport protocol.
It does not guarantee delivery or ordering of datagrams.

### TCP vs UDP
- TCP provides reliable, ordered delivery.
- UDP does not guarantee delivery or ordering.
- TCP establishes a connection using a handshake.
- UDP sends datagrams without a TCP-style handshake.

### Practical exercises
- Tested TCP connectivity using Test-NetConnection.
- Sent an HTTP request using Invoke-WebRequest.
- Created a UDP server using Node.js dgram.
- Created a UDP client using Node.js dgram.
- Sent a UDP datagram to the server.
- Inspected the UDP endpoint using Get-NetUDPEndpoint.

### Key takeaways
- TCP and UDP are transport-layer protocols.
- HTTP/1.1 and HTTP/2 commonly use TCP.
- HTTPS uses TLS to protect HTTP communication.
- HTTP/3 uses QUIC over UDP.
- TCP connectivity and successful application responses
  are different things.

  ## Day 6 — HTTP and HTTPS

- Learned HTTP request and response structure.
- Understood HTTP methods: GET, POST, PUT, PATCH and DELETE.
- Learned common HTTP status codes.
- Inspected HTTP status codes, headers and response bodies using PowerShell.
- Understood HTTPS and the role of TLS.
- Tested TCP connectivity on port 443.
- Sent an HTTPS request using Invoke-WebRequest.

## Day 7 — DNS and Domain Names

- Learned why DNS is required.
- Understood the DNS resolution process.
- Learned DNS record types: A, AAAA, CNAME, MX and TXT.
- Practiced DNS queries using nslookup.
- Used Resolve-DnsName in PowerShell.
- Inspected and cleared the Windows DNS cache.
- Understood the difference between DNS resolution, TCP connectivity and HTTP communication.

## Day 8 — Firewalls, Ports and Network Security

- Learned inbound and outbound network traffic.
- Understood firewall rules and their purpose.
- Inspected listening TCP ports using PowerShell.
- Identified processes associated with listening ports.
- Tested TCP connectivity.
- Understood 127.0.0.1 versus 0.0.0.0.
- Inspected Windows Defender Firewall profiles and rules.
- Learned AWS Security Group fundamentals.
- Understood the principle of least privilege.
## Day 9 — Reverse Proxy and Load Balancing

### Concepts learned
- Understood what a reverse proxy does.
- Learned how a load balancer distributes requests across backend servers.
- Understood Nginx as both a reverse proxy and a load balancer.
- Learned upstream server configuration in Nginx.
- Understood round-robin load balancing.
- Learned how Docker Compose service names allow containers to communicate.
- Understood why backend services do not need to expose their ports to the host.

### Practical implementation
- Created two independent Node.js backend instances.
- Created a Dockerfile to containerize the Node.js application.
- Configured Docker Compose to run both backend instances.
- Configured Nginx as a reverse proxy.
- Configured an upstream group containing both backend instances.
- Exposed Nginx through host port 8080.
- Sent multiple HTTP requests through Nginx.
- Verified that requests were distributed between node-1 and node-2.
- Stopped one backend instance and verified that the application remained accessible through the other instance.
- Restarted the stopped backend and verified that both instances were serving requests again.

### Key takeaways
- A reverse proxy receives client requests and forwards them to backend servers.
- A load balancer distributes incoming requests across multiple backend instances.
- Nginx uses round-robin distribution by default for this upstream configuration.
- Docker Compose provides internal networking between services.
- Running multiple backend instances improves application availability and provides opportunities for horizontal scaling.

### Day 10 – Docker Fundamentals: Images and Containers

**Topics Covered:**
- Understood the difference between Docker images and containers.
- Learned that Docker images act as templates for creating containers.
- Understood that multiple containers can be created from a single image.
- Learned that each container has its own independent lifecycle.
- Explored the difference between `docker ps` and `docker ps -a`.
- Inspected locally available Docker images using `docker images`.
- Reviewed running and stopped containers on the local machine.
- Understood container port mapping and host port mapping.
- Learned that containers have separate writable filesystems and independent default database storage.
- Discussed why Docker volumes are important for database data persistence.

**Practical Inspection:**
- Executed `docker images`.
- Executed `docker ps`.
- Executed `docker ps -a`.
- Identified running PostgreSQL, Nginx, and application containers.
- Compared the two PostgreSQL containers using the same `postgres:16-alpine` image.

**Key Learning:**
A Docker image is a reusable template, while a container is an independent instance created from that image. By default, separate containers do not share their writable data.

**Next Session:**
- Hands-on Docker container creation.
- Understanding Docker volumes.
- Persisting PostgreSQL data using Docker volumes.
- Testing data persistence after container removal and recreation.

**Status:** Completed


## Day 10 – Docker Images, Containers, and Volumes

### Topics Covered
- Difference between Docker images and containers.
- Understanding container lifecycle: running and stopped containers.
- Inspecting images and containers using `docker images`, `docker ps`, and `docker ps -a`.
- Understanding container port mapping.
- Understanding why container data is not automatically persistent.
- Introduction to Docker named volumes.
- Difference between removing a container and removing a volume.

### Practical Exercises
- Created a named Docker volume: `day10-postgres-data`.
- Created a PostgreSQL container using the named volume.
- Created an `employees` table and inserted sample records.
- Stopped and removed the PostgreSQL container.
- Recreated the container using the same named volume.
- Verified that the employee records remained available.

### Key Learnings
- A Docker image is a reusable template for creating containers.
- A container is an isolated instance created from an image.
- Named volumes help preserve data independently of container lifecycles.
- Removing a container does not automatically remove its named volume.
- Removing a volume deletes its stored data.
- Docker volumes provide persistence but are not a replacement for database backups.

### Status
- Completed: Docker images, containers, and named volume persistence.
- Next: Docker bind mounts – mounting Windows host directories into containers and observing live file changes.


## Day 10 – Docker Bind Mounts

### Topics Covered
- Understanding Docker bind mounts.
- Difference between named volumes and bind mounts.
- Connecting Windows host directories to Docker containers.
- Using read-only bind mounts.
- Understanding live file updates without rebuilding Docker images.

### Practical Implementation

Created an Nginx container and mounted a local HTML directory into the container.

**Host directory:**
`examples/day-10/bind-mount-site`

**Container directory:**
`/usr/share/nginx/html`

**Container configuration:**
- Container name: `bind-mount-nginx`
- Docker image: `nginx:latest`
- Host port: `8089`
- Container port: `80`
- Mount type: Bind mount
- Access mode: Read-only

### Practical Tests

1. Successfully started the Nginx container.
2. Accessed the website using `http://localhost:8089`.
3. Modified the HTML file on the Windows host.
4. Verified updated content in the browser without rebuilding the image.
5. Attempted to create a file inside the mounted directory from the container.
6. Received the expected `Read-only file system` error.

### Key Learnings

- Bind mounts connect host directories to container directories.
- Changes made on the host are reflected inside the container.
- Read-only mounts protect host files from container-side modifications.
- Bind mounts are useful during application development.

**Status:** Completed

### Day 11 – Docker Networking

**Topics Covered:**
- Docker bridge networks.
- Creating and inspecting a custom Docker network.
- Connecting containers to the same network.
- Container-to-container communication.
- Understanding Docker DNS and container names.
- Connecting to PostgreSQL from another container.

**Hands-on Practice:**

1. Created a custom Docker network named `day11-network`.
2. Started a PostgreSQL 16 Alpine container named `day11-postgres`.
3. Connected the PostgreSQL container to `day11-network`.
4. Verified PostgreSQL readiness using `pg_isready`.
5. Started a temporary PostgreSQL client container on the same network.
6. Connected to PostgreSQL using the container name `day11-postgres`.
7. Successfully executed:

```sql
SELECT current_database(), current_user;
```

**Expected Output:**

```text
 current_database | current_user
------------------+--------------
 appdb            | appuser
(1 row)
```

**Key Learnings:**

- Containers connected to the same custom bridge network can communicate with each other.
- Docker provides DNS resolution for container names within a custom network.
- We can connect to another container using its name instead of its IP address.
- Inside a container, `localhost` refers to that same container.
- Containers on the same Docker network can communicate using the destination container's internal port without publishing that port to the host.

**Practical Application:**

In a real-world application, a Node.js or Spring Boot backend container can connect to a PostgreSQL container using its container name and internal database port (`5432`).

**Status:** Completed and tested successfully.

### Day 12 – Dockerizing a Node.js API

**Topics Covered:**
- Building a Docker image for a Node.js API.
- Running the API in a Docker container.
- Passing database configuration through environment variables.
- Connecting the API container to PostgreSQL over a custom Docker network.
- Publishing the API port to the host machine.

**Hands-on Practice:**
- Created a Node.js API using the built-in HTTP module and the `pg` package.
- Added `/health` and `/db` endpoints.
- Created a Dockerfile and built the `day12-node-api` image.
- Ran the API as `day12-api` on `day11-network`.
- Fixed a JavaScript syntax error caused by declaring `pool` more than once.
- Rebuilt the image and confirmed the API started successfully.

**Key Learnings:**
- A containerized Node.js application can connect to PostgreSQL using the database container's name on a shared Docker network.
- Environment variables can provide database connection settings to the container.
- The API listens on `0.0.0.0` inside the container so its port can be published.
- Rebuild the image after changing source code that is copied into the image.

**Status:** API container starts successfully.