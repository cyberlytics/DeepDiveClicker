using Xunit;
using Data;
using Data.Model;
using DeepDiveClicker.Server.Services;
using DeepDiveClicker.Server.Classes.Containers;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;

namespace DeepDiveClicker.Tests{
    public class AuthenticatorServiceTests{
        private AuthenticatorService CreateServiceWithUsers(List<User> users){
        
            var options = new DbContextOptionsBuilder<DataContext>()
                .UseInMemoryDatabase(databaseName:"TestDB")
                .Options;
            var context =new DataContext(options);
            context.Users.AddRange(users);
            context.SaveChanges();

            return new AuthenticatorService(context); }
        [Fact]

        public void Encrypt_Should_Return_Hashed_Value(){
            var service = CreateServiceWithUsers(new List<User>());
            var password ="mypassword";
            var hash = service.Encrypt(password);
            Assert.NotNull(hash);
            Assert.Equal(64,hash.Length);
        }
        [Fact]
        public void Validate_Should_Return_True_When_Credentials_Match(){
            var service = CreateServiceWithUsers(new List<User>{
                new User { Name = "testone",Password = new AuthenticatorService(null!).Encrypt("1234")}
            });
            var login = new LoginContainer ("testone","1234");
            var result = service.Validate(login);
            Assert.True(result);
        }
        [Fact]
        public void Validate_Should_Return_False_When_User_Does_Not_Exists(){
            var service = CreateServiceWithUsers(new List<User>());
            var login = new LoginContainer ("testtwo","4321");
            var result = service.Validate(login);
            Assert.False(result);
        }
        [Fact]
        public void Validate_Should_Return_false_When_Password_Is_Wrong(){
            var service = CreateServiceWithUsers(new List<User>{
                new User {Name="testthree",Password = new AuthenticatorService(null!).Encrypt("correct")}
            });
            var login =new LoginContainer ("testthree","notcorrect");
            var result =service.Validate(login);
            Assert.False(result);
        }

    }

}