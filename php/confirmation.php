<!DOCTYPE html>
<?php
include 'connectionInfo.php';
?>

<html lang="en" xmlns="http://www.w3.org/1999/html" xmlns="http://www.w3.org/1999/html">
<head>
    <meta charset="UTF-8">

    <!-- bootstrap -->

    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css">
    <link rel="stylesheet" href="../css/styles.css">
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.3.1/jquery.min.js"></script>
    <script src="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/js/bootstrap.min.js"></script>
    <script src="../javascript/formReg.js"></script>
    <form action="../php/formReg2.php" novalidate></form>

    <?php
    include 'selectUserData.php';
    ?>

    <title>Registration Page</title>

    <link href="../css/styles.css"
          rel="stylesheet" type="text/css"/>

    <link href="../css/backgrounds.css"
          rel="stylesheet" type="text/css"/>
</head>

<body onload="registerHandlers()">

<?php
include '../php/formReg2.php';
?>
<div class = "reg">



    <nav class="navbar navbar-inverse">
        <div class="container-fluid">
            <div class="navbar header">
                <button type="button" class="navbar-toggle" data-toggle="collapse" data-target="#myNavbar">
                    <span class="icon-bar"></span>
                    <span class="icon-bar"></span>
                    <span class="icon-bar"></span>
                </button>
                <a class="navbar-brand" href="#">Seventh Heaven - A FFVII Fansite</a>
            </div>
            <div class="collapse navbar-collapse" id="myNavbar">
                <ul class="nav navbar-nav">
                    <li><a href="index.html" target="_blank">Home</a> </li>
                    <li><img src="../images/cloud.jpg" height="50px" width="45px"></li>
                    <li class="active"><a href="#">Registration</a></li>
                    <li><img src="../images/tifa.jpg" height="50px" width="45px"></li>
                    <li><a href="animations.html" target="_blank">Animations</a></li>
                    <li><img src="../images/aerith.jpg" height="50px" width="45px"></li>
                </ul>

            </div>


        </div>
    </nav>

    <div class="container-fluid text-center">
        <div class="row content">
            <div class="col-xs-12 col-sm-3 col-md-3 col-lg-3 sidenav">
                <div class="links">
                    <p> <a href="https://www.square-enix-games.com/en_US/home" target="_blank"
                           title="Visit the site of the company behind FFVII">Square Enix Website  </a></p>
                    <p><img src="../images/chocabo.png" alt="big guy" width="20px" height="20px"/>
                        <img src="../images/chocabo.png" alt="big guy" width="20px" height="20px"/>
                        <img src="../images/chocabo.png" alt="big guy" width="20px" height="20px"/>
                        <img src="../images/chocabo.png" alt="big guy" width="20px" height="20px"/></p>
                </div>
                <div class="links1">
                    <p><a href="https://a.co/d/2nBfJpm" target="_blank" title="Click to find the remake on Amazon">Buy Final Fantasy VII Remake</a></p>
                    <p><img src="../images/chocabo.png" alt="big guy" width="20px" height="20px"/>
                        <img src="../images/chocabo.png" alt="big guy" width="20px" height="20px"/>
                        <img src="../images/chocabo.png" alt="big guy" width="20px" height="20px"/>
                        <img src="../images/chocabo.png" alt="big guy" width="20px" height="20px"/></p>
                </div>

            </div>
        </div>
    </div>

    <div class="header">
        <h1> Seventh Heaven </h1>
        <h2> A Final Fantasy VII Fansite</h2>


    </div>


    <
    <form class="fields" id="myForm" method="post" novalidate
          action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"]);?>">>
        <!-- all the fields that make up the form -->
        <table>
            <div class="col-xs-12 col-sm-9 col-md-9">
                <tr>


                    <td><div id="userDiv" class="form-group"><div id="userLengthDiv" class="form-group">
                                <label for="userName">* User Name:</label>
                                <input disabled id="userName" type="text" name="userName"  maxlength="50"
                                       minlength="6" value="<?php echo $user; ?>"/>
                                <span class="userErr"> <?php echo $userError; ?> </span>
                                <span class="uLengthErr"> <?php echo $uLengthError; ?></span>
                                <span id="userErr" class="help-block hide"> Pleaser enter a Username </span>
                                <span id="lengthErr" class="help-block hide">User name must be between 6-50 characters</span>
                            </div></div></td>

                    <td><label for="birthDay">* Date of birth:</label><br/>
                        <input disabled id="birth" type="date" name="birth" value="<?php echo $DOB; ?>"/><br/>
                    </td>
                    <td>
                        <p><span class="error">* required field.</span></p>
                    </td>
                </tr>
                <tr>
                    <td><div id="passDiv" class="form-group"><div id="passLengthDiv" class="form-group">
                                <div id="sSearchDiv" class="form-group">
                                    <label for="password">* Password:</label>
                                    <input disabled id="password" type="password" name="password"  maxlength="50"
                                           minlength="8" value="<?php echo $pass; ?>"/>
                                    <span class="passErr"> <?php echo $passError; ?></span>
                                    <span class="passLengthErr"> <?php echo $passLengthError; ?></span>
                                    <span class="sSearchErr"> <?php echo $sSearchError; ?></span>
                                    <span id="passErr" class="help-block hide">Please enter a Password</span>
                                    <span id="passLengthErr" class="help-block hide">Password must be between 8-50 characters</span>
                                    <span id="sSearchErr" class="help-block hide">Password must contain at least one of each
                    [capital, lowercase, digit, and special character]</span>
                                </div></div></div></td>

                    <td><div id="secPassDiv" class="form-group"><div id="sPassLengthDiv" class="form-group">
                                <label for="repeatPassword">* Repeat Password:</label>
                                <input disabled id="repeatPassword" type="password" name="repeatPassword" value="<?php echo $rPass; ?>"  />
                                <span class="secPassErr"> <?php echo $secPassError; ?> </span>
                                <span class="sPassLengthErr"> <?php echo $sPassLengthError; ?></span>
                                <span id="secPassErr" class="help-block hide">Passwords do not match. Please retry both</span>
                                <span id="sPassLengthErr" class="help-block hide">Password must be between 8-50 characters</span>
                            </div></div></td>
                </tr>
                <tr>
                    <td><div id="firstNDiv" class="form-group"><div id="fNameLengthDiv" class="form-group">
                                <label for="firstName">* First Name:</label>
                                <input disabled id="firstName" type="text" name="firstName" maxlength="50" value="<?php echo $fName; ?>"/>
                                <span class="firstNErr"> <?php echo $firstNError; ?></span>
                                <span class="fNameLengthErr"> <?php echo $fNameLengthError; ?></span>
                                <span id="firstNErr" class="help-block hide">Please enter your first name</span>
                                <span id="fNameLengthErr" class="help-block hide">First name cannot be longer than 50 characters</span>
                            </div></div></td>


                    <td><div id="lastNDiv" class="form-group"><div id="lNameLengthDiv" class="form-group">
                                <label for="lastName">* Last Name:</label>
                                <input disbaled id="lastName" type="text" name="lastName" maxlength="50" value="<?php echo $lName; ?>" /><br/>
                                <span class="lastNErr"> <?php echo $lastNError; ?></span>
                                <span class="lNameLengthErr"> <?php echo $lNameLengthError; ?></span>
                                <span id="lastNErr" class="help-block hide">Please enter your last name</span>
                                <span id="lNameLengthErr" class="help-block hide">Last name cannot be longer than 50 characters</span>
                            </div></div></td>
                </tr>
                <tr>
                    <td><div id="addDiv" class="form-group"><div id="addLengthDiv" class="form-group">
                                <label for="addressLine1">* Address line 1:</label><br/>
                                <input disabled id="addressLine1" type="text" name="addressLine" maxlength="100" value="<?php echo $add; ?> "/>
                                <br/>
                                <span class="addErr"> <?php echo $addError; ?></span>
                                <span class="addLengthErr"> <?php echo $addLengthError; ?></span>
                                <span id="addErr" class="help-block hide">Please enter your address</span>
                                <span id="addLengthErr" class="help-block hide">Address cannot be longer than 100 characters
                            </div></div></td>

                    <td><label for="addressLine2">Address line 2:</label><br/>
                        <input id="addressLine2" type="text" name="addressLine2"  /><br/></td>
                </tr>
                <tr>
                    <td><div id="cityDiv" class="form-group"><div id="cityLengthDiv" class="form-group">
                                <label for="city">* City:</label><br/>
                                <input disbaled id="city" type="text" name="city" maxlength="50" value="<?php echo $city; ?>"/><br/>
                                <span class="cityErr"> <?php echo $cityError; ?></span>
                                <span class="cityLengthErr"> <?php echo $cityLengthError; ?></span>
                                <span id="cityErr" class="help-block hide">Please enter your city name</span>
                                <span id="cityLengthErr" class="help-block hide">City name cannot be longer than 50 characters</span>
                            </div></div></td>


                    <td><div id="stateDiv" class="form-group">
                            <label for="state-names">* Select your state</label><br/>
                            <select name="state-names" id="state-names" value="<?php echo $state; ?>">

                                <option value="NA"></option>
                                <option value="AL">Alabama</option>
                                <option value="AK">Alaska</option>
                                <option value="AZ">Arizona</option>
                                <option value="AR">Arkansas</option>
                                <option value="CA">California</option>
                                <option value="CO">Colorado</option>
                                <option value="CT">Connecticut</option>
                                <option value="DE">Delaware</option>
                                <option value="DC">District Of Columbia</option>
                                <option value="FL">Florida</option>
                                <option value="GA">Georgia</option>
                                <option value="HI">Hawaii</option>
                                <option value="ID">Idaho</option>
                                <option value="IL">Illinois</option>
                                <option value="IN">Indiana</option>
                                <option value="IA">Iowa</option>
                                <option value="KS">Kansas</option>
                                <option value="KY">Kentucky</option>
                                <option value="LA">Louisiana</option>
                                <option value="ME">Maine</option>
                                <option value="MD">Maryland</option>
                                <option value="MA">Massachusetts</option>
                                <option value="MI">Michigan</option>
                                <option value="MN">Minnesota</option>
                                <option value="MS">Mississippi</option>
                                <option value="MO">Missouri</option>
                                <option value="MT">Montana</option>
                                <option value="NE">Nebraska</option>
                                <option value="NV">Nevada</option>
                                <option value="NH">New Hampshire</option>
                                <option value="NJ">New Jersey</option>
                                <option value="NM">New Mexico</option>
                                <option value="NY">New York</option>
                                <option value="NC">North Carolina</option>
                                <option value="ND">North Dakota</option>
                                <option value="OH">Ohio</option>
                                <option value="OK">Oklahoma</option>
                                <option value="OR">Oregon</option>
                                <option value="PA">Pennsylvania</option>
                                <option value="RI">Rhode Island</option>
                                <option value="SC">South Carolina</option>
                                <option value="SD">South Dakota</option>
                                <option value="TN">Tennessee</option>
                                <option value="TX">Texas</option>
                                <option value="UT">Utah</option>
                                <option value="VT">Vermont</option>
                                <option value="VA">Virginia</option>
                                <option value="WA">Washington</option>
                                <option value="WV">West Virginia</option>
                                <option value="WI">Wisconsin</option>
                                <option value="WY">Wyoming</option>
                                <span class="stateErr"> <?php echo $stateError; ?></span>
                                <span id="stateErr" class="help-block hide">Please enter your state</span>
                            </select>
                    </td>
                </tr>
                <tr>
                    <td><div id="zipDiv" class="form-group"><div id="zipLengthDiv" class="form-group">
                                <div id="formZDiv" value="<?php echo $zip; ?>" class="form-group">
                                    <label for="zipCode">* Zip Code:</label><br/>
                                    <input disabled id="zipCode" type="text" name="zipCode" minlength="5" maxlength="10"/><br/>
                                    <span id="zipErr" class="help-block hide">Please enter your zip code</span>
                                    <span id="zipLengthErr" class="help-block hide">Zipcode must be between 5-10 characters</span>
                                    <span id="formZErr" class="help-block hide">Zipcode must be in the format of xxxxx or xxxxx-xxxx</span>
                                </div></div></div></td>

                    <td><div id="phoneDiv" class="form-group"><div id="phoneLengthDiv" class="form-group">
                                <div id="formPhDiv" value="<?php echo $phone; ?>" class="form-group">
                                    <label for="phoneNumber">* Phone Number:</label><br/>
                                    <input disabled id="phoneNumber" type="text" name="phoneNumber" maxlength="12" placeholder="xxx-xxx-xxxx"/><br/>
                                    <span id="phoneErr" class="help-block hide">Please enter a valid phone number</span>
                                    <span id="phoneLengthErr" class="help-block hide">Phone number cannot be longer than 12 characters</span>
                                    <span id="formPhErr" class="help-block hide">Phone number must be in the format of xxx-xxx-xxxx</span>
                                </div></div></div></td>

                </tr>
                <tr>

                    <td><div id="genderDiv" class="form-group">
                            <input disabled type="radio"
                                   name="gender" id="maleGender" <?php if ($gender=="male"){echo "checked";}?>
                                   value="male"/> <label for="maleGender">Male</label><br/>
                            <input disbaled type="radio"
                                   name="gender" id="femaleGender" <?php if ($gender=="female"){echo "checked";}?>
                                   value="female"/> <label for="femaleGender">Female</label><br/>
                            <input disabled type="radio"
                                   name="gender" id="otherGender" <?php if ($gender=="other"){echo "checked";}?>
                                   value="other"/> <label for="otherGender">Other</label>
                            <span class="genderErr"> <?php echo $genderError; ?></span>
                            <span id="genderErr" class="help-block hide">Please pick a gender option</span>
                            <p> * </p>
                        </div></td>
                    <td><div id="marryDiv" class="form-group">
                            <input disabled type="radio"
                                   name="marriage" id="marryTrue" <?php if ($maritalStatus=="married"){echo "checked";}?>
                                   value="married"/> <label for="marryTrue">Married</label><br/>
                            <input disabled type="radio"
                                   name="marriage" id="marryFalse" <?php if ($maritalStatus=="notmarried"){echo "checked";}?>
                                   value="notmarried"/> <label for="marryFalse">Not Married</label><br/>
                            <span class="marryErr"> <?php echo $marryError; ?></span>
                            <span id="marryErr" class="help-block hide">Please enter your marital status</span>
                            <p>*</p>
                    </td>
                </tr>
                <tr>
                    <td colspan="2">
                        <div id="emailDiv" class="form-group"><div id="navEmailDiv" class="form-group">
                                <label for="emailAdress">* Email Address:</label>
                                <input disabled id="emailAdress" type="email" name="email" placeholder="x@x.x"
                                       value="<?php echo $email; ?>"/>
                                <span class="emailErr"> <?php echo $emailError; ?></span>
                                <span class="navEmailErr"> <?php echo $navEmailError; ?></span>
                            </div></div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <input disabled type="submit" value="Submit Data" id="submitButton"
                               class="btn btn-primary"/>
                    </td>
                    <td>
                        <input disabled type="reset" value="Reset Data" class="btn btn-primary" />
                    </td>
                </tr>
            </div>
        </table>

    </form>



    <br/><br/><br/>
    <footer>
        <a href="https://store.na.square-enix-games.com/en_US" target="_blank"
           title="Buy Final Fantasy Merch">Square Enix Store  </a>
        <h6>&copy;Final Fantasy VII and Final Fantasy VII Remake owned by Square Enix</h6>
    </footer>

</div>
</body>

</html>