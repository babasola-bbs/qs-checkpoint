# csharp-service/Dockerfile
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ./CsharpService/*.csproj ./CsharpService/
RUN dotnet restore ./CsharpService/CsharpService.csproj
COPY . .
WORKDIR /src/CsharpService
RUN dotnet publish ./CsharpService.csproj -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 5000
ENV ASPNETCORE_URLS=http://0.0.0.0:5000
CMD ["dotnet", "CsharpService.dll"]
