# Python App
This small application is used to demonstrate the capabilities of the different Web Balancers. It only sends a small JSON object back to the user.

### Routes
1. **/**: GET Request, immediately returns JSON.
2. **/traffic**: GET Request, does some math and then returns JSON.

### Building the image
```
docker build -t my-python-app .
```

### Running the Container
```
docker run -d --name my-python -p 3001:3000 my-python-app
```