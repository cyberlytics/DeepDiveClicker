namespace DeepdiveClicker.Tests.Tests;

using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Controllers;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Net;

public class UserControllerTests : TestClassBase
{

    protected UserController controller;

    protected override void InitServices()
    {
        base.InitServices();
        this.controller = new(this.context);
    }

    [Fact]
    public void DeleteUser_Should_Return_Ok_When_User_Is_Successfully_Deleted()
    {
        InitServices();
        var result = this.controller.DeleteUser("b");

        var statusResult = Assert.IsType<StatusCodeResult>(result);
        Assert.Equal((int)HttpStatusCode.OK, statusResult.StatusCode);
        Assert.False(this.context.Users.Any(x => x.Name == "b"), "User was not deleted.");
    }

    [Fact]
    public void DeleteUser_Should_Return_NotFound_When_User_Does_Not_Exists_For_Delete()
    {
        InitServices();
        var result = this.controller.DeleteUser("x");
        var statusResult = Assert.IsType<StatusCodeResult>(result);
        Assert.Equal(StatusCodes.Status404NotFound, statusResult.StatusCode);
        Assert.False(this.context.Users.Any(x => x.Name == "x"), "User was deleted although it should not exist.");
    }

    [Fact]
    public void UpdateUser_Should_Return_NotFound_When_User_Does_Not_Exist_For_Update()
    {
        InitServices();
        var result = this.controller.UpdateUser("x", new UserContainer("unbekanntEmail"));

        var statusResult = Assert.IsType<StatusCodeResult>(result);
        Assert.Equal(StatusCodes.Status404NotFound, statusResult.StatusCode);
    }

    [Fact]
    public void UpdateUser_Should_Return_Ok_When_User_Is_Successfully_Updated()
    {
        InitServices();
        var result = this.controller.UpdateUser("a", new UserContainer("neueEmailFuerA"));

        var statusResult = Assert.IsType<StatusCodeResult>(result);
        Assert.Equal((int)HttpStatusCode.OK, statusResult.StatusCode);
        var user = this.context.Users.First(x => x.Name == "a");
        Assert.Equal("neueEmailFuerA", user.Email);
    }

    [Fact]
    public void Get_User_Successfull()
    {
        InitServices();
        ActionResult<UserContainer> result = this.controller.GetUser("a");

        Assert.NotNull(result.Result);
        var okResult = Assert.IsType<OkObjectResult>(result.Result);
        var userContainer = Assert.IsType<UserContainer>(okResult.Value);
        Assert.Equal("abc", userContainer.Email);
    }

    [Fact]
    public void Get_User_Fails()
    {
        InitServices();
        ActionResult<UserContainer> result = this.controller.GetUser("NotFound");

        Assert.NotNull(result.Result);
        var okResult = Assert.IsType<NotFoundObjectResult>(result.Result);
        Assert.Equal(okResult.StatusCode, 404);
        Assert.Equal(okResult.Value, "User not found.");
    }
}
