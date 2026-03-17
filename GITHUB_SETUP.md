# GitHub Setup

## Create Repository

1. Go to https://github.com/new
2. Name: `petstore-api-testing`
3. Click "Create repository"

## Push Code

```bash
cd c:\Users\kelly\user-register\Petstore
git init
git add .
git commit -m "API tests for Petstore"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/petstore-api-testing.git
git push -u origin main
```

## Run Tests

After cloning:
```bash
npm install
npm test
```

## Submit

- GitHub link: `https://github.com/YOUR_USERNAME/petstore-api-testing`
- Report: See TEST_REPORT.md
