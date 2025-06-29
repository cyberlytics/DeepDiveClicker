namespace DeepdiveClicker.Tests.Tests;

using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Controllers;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Net;

public class FishControllerTests : TestClassBase
{

    protected FishController controller;

    protected override void InitServices()
    {
        base.InitServices();
        this.controller = new(this.context);
    }

    [Fact]
    public void DeleteUser_Should_Return_Ok_When_User_Is_Successfully_Deleted()
    {
        InitServices();
        var result = this.controller.GetFishs();

        Assert.Equal(3, result.Count());
    }
}
