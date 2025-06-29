# Deep Dive Clicker

## Getting started
Clone the [repository](https://git.oth-aw.de/bab8/deepdiveclicker) to your local maschine.

## Description
The Deep Diver Clicker is designed as a type of game called clicker game in which images of fish appear at random positions on the screen. A user is able to click on the fish, which removes them while awarding a virtual currency.
This currency can then be used to buy specific upgrades that, for example, increase the size of the canvas.

## Installation
In order to set up your own instance of the Deep Dive Clicker, you need to compile back- and frontend seperatly.

### Frontend
The frontend is coded in React and Vite. Go to the directory `sys-src/deepdiveclicker.client` and execute the following bash commands.
```
npm install
npm run build
```

### Backend
The backend is developed as an ASP.NET Core Web API with an Entity Framework connection to a PostgreSQL database. 
In order to start the backend you navigate to the directory `sys-src/DeepDiveClicker.Client` and execute the following bash commands
```
dotnet restore
dotnet build
dotnet run
```
In addition, you should also configure the database. A follow-along tutorial is specified in the _how to database.md_ file.

## Support
For support you can contact [Sven Kiliman](mailto:s.kilimann@oth-aw.de) or [Daniel M. Hartl](mailto:d.hartl@oth-aw.de).

## Roadmap
Features in (planned) development are
- Passwords for user login
- Fish generation orchestrated by the backend => completely centralized content management
- Income generation while the user is offline
- Database managed in game sales
- GUI for administration and content management


## Contributing
We're open for contributions.

## Authors and acknowledgment
We greatly appreciate the mentorship and guidance of [Prof. Dr.-Ing. Christoph P. Neumann](mailto:c.neumann@oth-aw.de).

The members of the development team are [Sven Kiliman](mailto:s.kilimann@oth-aw.de), [Daniel M. Hartl](mailto:d.hartl@oth-aw.de), [Johannes G. Grosch](mailto:j.grosch@oth-aw.de) and [Mohammad Fadavi](mailto:m.fadavi@oth-aw.de)

## License
MIT License

Copyright (c) [2025] [Sven Kilimann, Maximilian Harting, Daniel M. Hartl, Johannes G. Grosch, Mohammad Fadavi]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Project status
As the class in which the project was carried out has been completed, active development has been suspended until further notice.
