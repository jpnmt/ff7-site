<?php

$user = $pass = $rPass = $fName = $lName = $add = $city = $state = $zip = $phone = $gender =
$marry  = $email = $DOB  =  "";

$userError = $passError = $secPassError = $firstNError = $lastNError = $addError = $cityError = $stateError =
$genderError = $marryError = $emailError = $zipErr = $phoneErr = $birthErr = "";

$uLengthError = $passLengthError = $sPassLengthError = $fNameLengthError = $lNameLengthError = $addLengthError =
$cityLengthError = "";

$sSearchError = $navEmailError = "";

$isValid = false;


if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $isValid = true;

    $user = clean_input($_POST["userName"]);
    if (empty($user)) {
        $userError = "Pleaser enter a Username";
        $isValid = false;
    } else {
        if (strlen(trim($user)) < 6 || (strlen(trim($user))) > 50) {
            $uLengthError = "Username must be between 6-50 characters";
            $isValid = false;
        }
    }

    $pass = clean_input($_POST["password"]);
    if (empty($pass)) {
        $passError = "Please enter a password";
        $isValid = false;
    } else {
        if (strlen(trim($pass)) < 8 || (strlen(trim($pass))) > 50) {
            $passLengthError = "Password must be between 8-50 characters";
            $isValid = false;
        } else {
            if (!preg_match( "/[A-Za-z\d!@#$%^&*()_+={};':,.<>?]/" , $pass)) {
                $sPassLengthError = "Password must contain at least one of each
                    [capital, lowercase, digit, and special character";
                $isValid = false;
            }
        }
    }

    $rPass = clean_input($_POST["repeatPassword"]);
    if ($pass != $rPass) {
        $secPassError = "Passwords must match";
        $isValid = false;
    }

    $fName = clean_input($_POST["firstName"]);
    if (empty($fName)) {
        $firstNError = "Please enter your first name";
        $isValid = false;
    } else {
        if (strlen(trim($fName)) > 50) {
            $fNameLengthError = "First name cannot be longer than 50 characters";
            $isValid = false;
        }
    }

    $lName = clean_input($_POST["lastName"]);
    if (empty($lName)) {
        $lastNError = "Please enter your last name";
        $isValid = false;
    } else {
        if (strlen(trim($lName)) > 50) {
            $lNameLengthError = "Last name cannot be longer than 50 characters";
            $isValid = false;
        }
    }

    $add = clean_input($_POST["addressLine"]);
    if (empty($add)) {
        $addError = "Please enter your address";
        $isValid = false;
    } else {
        if (strlen(trim($add)) > 100) {
            $addLengthError = "Address cannot be longer than 100 characters";
            $isValid = false;
        }
    }

    $city = clean_input($_POST["city"]);
    if (empty($city)) {
        $cityError = "Please enter your city";
        $isValid = false;
    } else {
        if (strlen(trim($city)) > 50) {
            $cityLengthError = "City name cannot be longer than 50 characters";
            $isValid = false;
        }
    }
    $state = clean_input($_POST["state-names"]);
    if (empty($state)) {
        $stateError = "Please choose a state";
        $isValid = false;
    }

    $zip = clean_input($_POST["zipCode"]);
    if (empty($zip)) {
        $zipErr = "Please enter your zip code";
        $isValid = false;
    }

    $phone = clean_input($_POST["phoneNumber"]);
    if (empty($phone)) {
        $phoneErr = "Please enter your phone number";
        $isValid = false;
    }

    $DOB = clean_input($_POST["birth"]);
    if (empty($DOB)) {
        $birthErr = "Please enter your birthday";
        $isValid = false;
    }

    if (isset($_POST["gender"])) {
        $gender = clean_input($_POST["gender"]);
        if (empty($_POST["gender"])) {
            $genderError = "Gender is required";
            $isValid = false;
        }
    } else {
        $genderError = "Gender is required";
        $isValid = false;
    }

    if (isset($_POST["marry"])) {
        $marry = clean_input($_POST["maritalStatus"]);
        if (empty($_POST["marry"])) {
            $marryError = "Marriage status is required";
            $isValid = false;
        }
    }
    $email = clean_input($_POST["email"]);
    if (empty($email)) {
        $emailError = " Email is required";
        $isValid = false;
    } else {
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $navEmailError = "Invalid email format";
            $isValid = false;
        }
    }
}

function clean_input($data)
{
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}


?>


