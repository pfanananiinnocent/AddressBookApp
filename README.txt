
# Address Book App - Full Stack

## Prerequisites

- [.NET 6 SDK](https://dotnet.microsoft.com/download)
- [Node.js & npm](https://nodejs.org/)
- [Angular CLI](https://angular.io/cli)
- SQL Server (or LocalDB)

## Structure

- `AddressBook.API/` - Backend (.NET Core Web API)
- `AddressBookApp/` - Frontend (Angular)

## How to Run

### 1. Clone and Navigate

```bash
git clone https://github.com/pfanananiinnocent/AddressBookApp.git
cd AddressBookApp
```

### 2. Backend Setup

```bash
cd AddressBook.API
dotnet restore
dotnet ef database update
dotnet run
```

### 3. Frontend Setup

```bash
cd ../address-book-ui
npm install
ng serve
```

Open browser: http://localhost:4200

