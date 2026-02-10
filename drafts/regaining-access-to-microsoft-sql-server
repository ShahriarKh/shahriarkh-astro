Recently, I've been checking my disk usage because my main drive got almost full. Digging folders (I definitely don't go folder by folder, I use TreeSize), I found a 25G Sql Server ERRORLOG!
However, when I tried to login to that old instance to check the logs, I faced an error telling me windows auth is not
```
net start MSSQLSERVER /m
(or) net start MSSQL$INSTANCENAME /m
```
```
sqlcmd -E
```
```
CREATE LOGIN [domain/YourWindowsUser] FROM WINDOWS;
ALTER SERVER ROLE sysadmin ADD MEMBER [domain/YourWindowsUser];
GO
```
```
net stop MSSQLSERVER
net start MSSQLSERVER
```
