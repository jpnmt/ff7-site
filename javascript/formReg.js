function chkUsername() {
    var user = document.getElementById("userName");
    var enteredUserLength = user.value.length;
    var uMaxLength = user.maxLength;
    var uMinLength = user.minLength;
    if (user) {
        if (user.value == "") {
            var uDiv = document.getElementById("userDiv");
            if (uDiv) {
                uDiv.classList.add("has-error");
                uDiv.classList.remove("has-success");
            }
            var uErr = document.getElementById("userErr");
            if (uErr) {
                uErr.classList.remove("hide");
                uErr.classList.add("show");
            }
            return false;
        } else if (enteredUserLength <= uMinLength) {
            var uLDiv = document.getElementById("userLengthDiv");
            if (uLDiv) {
                uLDiv.classList.add("has-error");
                uLDiv.classList.remove("has-success");
            }
            var countUErr = document.getElementById("lengthErr");
            if (countUErr) {
                countUErr.classList.remove("hide");
                countUErr.classList.add("show");
            }
            return false;
        } else if (enteredUserLength >= uMaxLength) {
            var uLDiv = document.getElementById("userLengthDiv");
            if (uLDiv) {
                uLDiv.classList.add("has-error");
                uLDiv.classList.remove("has-success");
            }
            var countUErr = document.getElementById("lengthErr");
            if (countUErr) {
                countUErr.classList.remove("hide");
                countUErr.classList.add("show");
            }

            return false;

        } else {
            var uDiv = document.getElementById("userDiv");
            var uLDiv = document.getElementById("userLengthDiv");
            if (uDiv) {
                uDiv.classList.remove("has-error");
                uDiv.classList.add("has-success");
            }
            else if (uLDiv) {
                uLDiv.classList.remove("has-error");
                uLDiv.classList.add("has-success");
            }
            var uErr = document.getElementById("userErr");
            var countUErr = document.getElementById("lengthErr");
            if (uErr) {
                uErr.classList.add("hide");
                uErr.classList.remove("show");
            } else if (countUErr) {
                countUErr.classList.add("hide");
                countUErr.classList.remove("show");
            }


            var subBtn = document.getElementById("submitButton");
            if (subBtn) {
                subBtn.disabled = false;
            }
            return true;
        }

    }
    return false;

}



function chkPasswords() {
    var pass = document.getElementById("password");
    var rPass = document.getElementById("repeatPassword");
    var enteredPassLength = pass.value.length;
    var pMaxLength = pass.maxLength;
    var pMinLength = pass.minLength;
    var passValue = pass.value;
    var index = passValue.search( /[A-Z]/ && /[a-z]/ && /\d/ && /^[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]*$/)

    if (pass && rPass) {
        if (pass.value == "") {
            var pDiv = document.getElementById("passDiv");
            if (pDiv) {
                pDiv.classList.add("has-error");
                pDiv.classList.remove("has-success");
            }
            var pErr = document.getElementById("passErr");
            if (pErr) {
                pErr.classList.remove("hide");
                pErr.classList.add("show");
            }
            return false;
        } else if (enteredPassLength <= pMinLength) {
            var pLDiv = document.getElementById("passLengthDiv");
            if (pLDiv) {
                pLDiv.classList.add("has-error");
                pLDiv.classList.remove("has-success");
            }
            var pLErr = document.getElementById("passLengthErr");
            if (pLErr) {
                pLErr.classList.remove("hide");
                pLErr.classList.add("show");
            }
            return false;
        } else if (enteredPassLength >= pMaxLength) {
            var pLDiv = document.getElementById("passLengthDiv");
            if (pLDiv) {
                pLDiv.classList.add("has-error");
                pLDiv.classList.remove("has-success");
            }
            var pLErr = document.getElementById("passlengthErr");
            if (pLErr) {
                pLErr.classList.remove("hide");
                pLErr.classList.add("show");
            }

            return false;

        } else if (index != 0) {
            var sSDiv = document.getElementById("sSearchDiv");
            if (sSDiv) {
                sSDiv.classList.add("has-error");
                sSDiv.classList.remove("has-success");
            }
            var sSErr = document.getElementById("sSearchErr");
            if (sSErr) {
                sSErr.classList.remove("hide");
                sSErr.classList.add("show");
            }

            return false;

        } else {
            var pDiv = document.getElementById("passDiv");
            var pLDiv = document.getElementById("passLengthDiv");
            var sSDiv = document.getElementById("sSearchDiv");
            if (pDiv) {
                pDiv.classList.remove("has-error");
                pDiv.classList.add("has-success");
            } else if (pLDiv) {
                pLDiv.classList.remove("has-error");
                pLDiv.classList.add("has-success")
            } else if (sSDiv) {
                sSDiv.classList.remove("has-error");
                sSDiv.classList.add("has-success")
            }
            var pErr = document.getElementById("passErr");
            var pLErr = document.getElementById("passlengthErr");
            var sSErr = document.getElementById("sSearchErr");
            if (pErr) {
                pErr.classList.add("hide");
                pErr.classList.remove("show");
            } else if (pLErr) {
                pLErr.classList.add("hide");
                pLErr.classList.remove("show");
            } else if (sSErr) {
                pLErr.classList.add("hide");
                pLErr.classList.remove("show");
            }
        }

        if (pass.value != rPass.value) {
            var sDiv = document.getElementById("secPassDiv");
            if (sDiv) {
                sDiv.classList.add("has-error");
                sDiv.classList.remove("has-success");
            }
            var sErr = document.getElementById("secPassErr");
            if (sErr) {
                sErr.classList.remove("hide");
                sErr.classList.add("show");
            }
            return false;
        } else {
            var sDiv = document.getElementById("secPassDiv");
            if (sDiv) {
                sDiv.classList.remove("has-error");
                sDiv.classList.add("has-success");
            }
            var sErr = document.getElementById("secPassErr");
            if (sErr) {
                sErr.classList.add("hide");
                sErr.classList.remove("show");
            }
            var subBtn = document.getElementById("submitButton");
            if (subBtn) {
                subBtn.disabled = false;
            }
            return true;
        }
    }
    return false;
}

function chkFName() {
    var first = document.getElementById("firstName");
    var enteredFNameLength = first.value.length;
    var FNMaxLength = first.maxLength;

    if (first) {
        if (first.value == "") {
            var fDiv = document.getElementById("firstNDiv");
            if (fDiv) {
                fDiv.classList.add("has-error");
                fDiv.classList.remove("has-success");
            }
            var fErr = document.getElementById("firstNErr");
            if (fErr) {
                fErr.classList.remove("hide");
                fErr.classList.add("show");
            }
            return false;
        } else if (enteredFNameLength >= FNMaxLength) {
            var FNLDiv = document.getElementById("fNameLengthDiv");
            if (FNLDiv) {
                FNLDiv.classList.add("has-error");
                FNLDiv.classList.remove("has-success");
            }
            var FNLErr = document.getElementById("fNameLengthErr");
            if (FNLErr) {
                FNLErr.classList.remove("hide");
                FNLErr.classList.add("show");
            }

            return false;

        }else {
            var fDiv = document.getElementById("firstNDiv");
            var FNLDiv = document.getElementById("fNameLengthDiv");
            if (fDiv) {
                fDiv.classList.remove("has-error");
                fDiv.classList.add("has-success");
            } else if (FNLDiv) {
                FNLDiv.classList.remove("has-error");
                FNLDiv.classList.add("has-success");
            }
            var fErr = document.getElementById("firstNErr");
            var FNLErr = document.getElementById("fNameLengthErr");
            if (fErr) {
                fErr.classList.add("hide");
                fErr.classList.remove("show");
            } else if (FNLErr) {
                FNLErr.classList.add("hide");
                FNLErr.classList.remove("show");
            }
            var subBtn = document.getElementById("submitButton");
            if (subBtn) {
                subBtn.disabled = false;
            }
            return true;

        }
    }
    return false;
}

function chkLName() {
    var last = document.getElementById("lastName");
    var enteredLNameLength = last.value.length;
    var LNMaxLength = last.maxLength;


    if (last) {
        if (last.value == "") {
            var lDiv = document.getElementById("lastNDiv");
            if (lDiv) {
                lDiv.classList.add("has-error");
                lDiv.classList.remove("has-success");
            }
            var lErr = document.getElementById("lastNErr");
            if (lErr) {
                lErr.classList.remove("hide");
                lErr.classList.add("show");
            }
            return false;
        }  else if (enteredLNameLength >= LNMaxLength) {
            var LNLDiv = document.getElementById("lNameLengthDiv");
            if (LNLDiv) {
                LNLDiv.classList.add("has-error");
                LNLDiv.classList.remove("has-success");
            }
            var LNLErr = document.getElementById("lNameLengthErr");
            if (LNLErr) {
                LNLErr.classList.remove("hide");
                LNLErr.classList.add("show");
            }

            return false;

        }else {
            var lDiv = document.getElementById("lastNDiv");
            var LNLDiv = document.getElementById("lNameLengthDiv");
            if (lDiv) {
                lDiv.classList.remove("has-error");
                lDiv.classList.add("has-success");
            } else if (LNLDiv) {
                LNLDiv.classList.remove("has-error");
                LNLDiv.classList.add("has-success");
            }
            var lErr = document.getElementById("lastNErr");
            var LNLErr = document.getElementById("lNameLengthErr");
            if (lErr) {
                lErr.classList.add("hide");
                lErr.classList.remove("show");
            } else if (LNLErr) {
                LNLErr.classList.add("hide");
                LNLErr.classList.remove("show");
            }
            var subBtn = document.getElementById("submitButton");
            if (subBtn) {
                subBtn.disabled = false;
            }
            return true;

        }
    }
    return false;
}

function chkAdd() {
    var add = document.getElementById("addressLine1");
    var enteredAddLength = add.value.length;
    var addMaxLength = add.maxLength;
    if (add) {
        if (add.value == "") {
            var addDiv = document.getElementById("addDiv");
            if (addDiv) {
                addDiv.classList.add("has-error");
                addDiv.classList.remove("has-success");
            }
            var addErr = document.getElementById("addErr");
            if (addErr) {
                addErr.classList.remove("hide");
                addErr.classList.add("show");
            }
            return false;
        } else if (enteredAddLength >= addMaxLength) {
            var aLDiv = document.getElementById("addLengthDiv");
            if (aLDiv) {
                aLDiv.classList.add("has-error");
                aLDiv.classList.remove("has-success");
            }
            var aLErr = document.getElementById("addLengthErr");
            if (aLErr) {
                aLErr.classList.remove("hide");
                aLErr.classList.add("show");
            }

            return false;

        } else {
            var addDiv = document.getElementById("addDiv");
            var aLDiv = document.getElementById("addLengthDiv");
            if (addDiv) {
                addDiv.classList.remove("has-error");
                addDiv.classList.add("has-success");
            } else if (aLDiv) {
                aLDiv.classList.remove("has-error");
                aLDiv.classList.add("has-success");
            }
            var addErr = document.getElementById("addErr");
            var aLErr = document.getElementById("addLengthErr");
            if (addErr) {
                addErr.classList.add("hide");
                addErr.classList.remove("show");
            } else if (aLErr) {
                aLErr.classList.add("hide");
                aLErr.classList.remove("show");
            }
            var subBtn = document.getElementById("submitButton");
            if (subBtn) {
                subBtn.disabled = false;
            }
            return true;

        }
    }
    return false;
}

function chkCity() {
    var c = document.getElementById("city");
    var enteredCityLength = c.value.length;
    var cityMaxLength = c.maxLength;
    if (c) {
        if (c.value == "") {
            var cDiv = document.getElementById("cityDiv");
            if (cDiv) {
                cDiv.classList.add("has-error");
                cDiv.classList.remove("has-success");
            }
            var cErr = document.getElementById("cityErr");
            if (cErr) {
                cErr.classList.remove("hide");
                cErr.classList.add("show");
            }
            return false;
        } else if (enteredCityLength >= cityMaxLength) {
            var cLDiv = document.getElementById("cityLengthDiv");
            if (cLDiv) {
                cLDiv.classList.add("has-error");
                cLDiv.classList.remove("has-success");
            }
            var cLErr = document.getElementById("cityLengthErr");
            if (cLErr) {
                cLErr.classList.remove("hide");
                cLErr.classList.add("show");
            }

            return false;

        }else {
            var cDiv = document.getElementById("cityDiv");
            var cLDiv = document.getElementById("cityLengthDiv");
            if (cDiv) {
                cDiv.classList.remove("has-error");
                cDiv.classList.add("has-success");
            } else if (cLDiv) {
                cLDiv.classList.remove("has-error");
                cLDiv.classList.add("has-success");
            }
            var cErr = document.getElementById("cityErr");
            var cLErr = document.getElementById("cityLengthErr");
            if (cErr) {
                cErr.classList.add("hide");
                cErr.classList.remove("show");
            } else if (cLErr) {
                cLErr.classList.add("hide");
                cLErr.classList.remove("show");
            }
            var subBtn = document.getElementById("submitButton");
            if (subBtn) {
                subBtn.disabled = false;
            }
            return true;

        }
    }
    return false;
}

function chkZip() {
    var zip = document.getElementById("zipCode");
    var enteredZipLength = zip.value.length;
    var zMaxLength = zip.maxLength;
    var zMinLength = zip.minLength;
    var zipValue = zip.value;
    var index = zipValue.search( /\d\d\d\d\d/ || /\d\d\d\d\d[-]\d\d\d\d/)

    if (zip) {
        if (zip.value == "") {
            var zDiv = document.getElementById("zipDiv");
            if (zDiv) {
                zDiv.classList.add("has-error");
                zDiv.classList.remove("has-success");
            }
            var zErr = document.getElementById("zipErr");
            if (zErr) {
                zErr.classList.remove("hide");
                zErr.classList.add("show");
            }
            return false;
        } else if (enteredZipLength <= zMinLength) {
            var zLDiv = document.getElementById("zipLengthDiv");
            if (zLDiv) {
                zLDiv.classList.add("has-error");
                zLDiv.classList.remove("has-success");
            }
            var zLErr = document.getElementById("zipLengthErr");
            if (zLErr) {
                zLErr.classList.remove("hide");
                zLErr.classList.add("show");
            }
            return false;
        } else if (enteredZipength >= zMaxLength) {
            var zLDiv = document.getElementById("zipLengthDiv");
            if (zLDiv) {
                zLDiv.classList.add("has-error");
                zLDiv.classList.remove("has-success");
            }
            var zLErr = document.getElementById("zipLengthErr");
            if (zLErr) {
                zLErr.classList.remove("hide");
                zLErr.classList.add("show");
            }

            return false;

        } else if (index != 0) {
            var fZDiv = document.getElementById("formZDiv");
            if (fZDiv) {
                fZDiv.classList.add("has-error");
                fZDiv.classList.remove("has-success");
            }
            var fZErr = document.getElementById("formZErr");
            if (fZErr) {
                fZErr.classList.remove("hide");
                fZErr.classList.add("show");
            }

            return false;

        }else {
            var zDiv = document.getElementById("zipDiv");
            var zLDiv = document.getElementById("zipLengthDiv");
            var fZDiv = document.getElementById("formZDiv");
            if (zDiv) {
                zDiv.classList.remove("has-error");
                zDiv.classList.add("has-success");
            } else if (zLDiv) {
                zLDiv.classList.remove("has-error");
                zLDiv.classList.add("has-success");
            } else if (fZDiv) {
                fZDiv.classList.remove("has-error");
                fZDiv.classList.add("has-success");
            }
            var zErr = document.getElementById("zipErr");
            var zLErr = document.getElementById("zipLengthErr");
            var fZErr = document.getElementById("formZErr");
            if (zErr) {
                zErr.classList.add("hide");
                zErr.classList.remove("show");
            } else if (zLErr) {
                zLErr.classList.add("hide");
                zLErr.classList.remove("show");
            } else if (fZErr) {
                fZErr.classList.add("hide");
                fZErr.classList.remove("show");
            }
            var subBtn = document.getElementById("submitButton");
            if (subBtn) {
                subBtn.disabled = false;
            }
            return true;

        }
    }
    return false;
}

function chkPhone() {
    var phone = document.getElementById("phoneNumber");
    var enteredPhoneLength = phone.value.length;
    var phoneMaxLength = phone.maxLength;
    var phoneValue = phone.value;
    var index = phoneValue.search( /\d\d\d[-]\d\d\d[-]\d\d\d\d/)
    if (phone) {
        if (phone.value == "") {
            var phoneDiv = document.getElementById("phoneDiv");
            if (phoneDiv) {
                phoneDiv.classList.add("has-error");
                phoneDiv.classList.remove("has-success");
            }
            var phoneErr = document.getElementById("phoneErr");
            if (phoneErr) {
                phoneErr.classList.remove("hide");
                phoneErr.classList.add("show");
            }
            return false;
        } else if (enteredPhoneLength >= phoneMaxLength) {
            var phoneLDiv = document.getElementById("phoneLengthDiv");
            if (phoneLDiv) {
                phoneLDiv.classList.add("has-error");
                phoneLDiv.classList.remove("has-success");
            }
            var phoneLErr = document.getElementById("phoneLengthErr");
            if (phoneLErr) {
                phoneLErr.classList.remove("hide");
                phoneLErr.classList.add("show");
            }

            return false;

        } else if (index != 0) {
            var fPhDiv = document.getElementById("formPhDiv");
            if (fPhDiv) {
                fPhDiv.classList.add("has-error");
                fPhDiv.classList.remove("has-success");
            }
            var fPhErr = document.getElementById("formPhErr");
            if (fPhErr) {
                fPhErr.classList.remove("hide");
                fPhErr.classList.add("show");
            }

            return false;

        } else {
            var phoneDiv = document.getElementById("phoneDiv");
            var phoneLDiv = document.getElementById("phoneLengthDiv");
            var fPhDiv = document.getElementById("formPhDiv");
            if (phoneDiv) {
                phoneDiv.classList.remove("has-error");
                phoneDiv.classList.add("has-success");
            } else if (phoneLDiv) {
                phoneLDiv.classList.remove("has-error");
                phoneLDiv.classList.add("has-success");
            } else if (fPhDiv) {
                fPhDiv.classList.remove("has-error");
                fPhDiv.classList.add("has-success");
            }
            var phoneErr = document.getElementById("zipErr");
            var phoneLErr = document.getElementById("phoneLengthErr");
            var fPhErr = document.getElementById("formPhErr");
            if (phoneErr) {
                phoneErr.classList.add("hide");
                phoneErr.classList.remove("show");
            } else if (phoneLErr) {
                phoneLErr.classList.add("hide");
                phoneLErr.classList.remove("show");
            } else if (fPhErr) {
                fPhErr.classList.add("hide");
                fPhErr.classList.remove("show");
            }
            var subBtn = document.getElementById("submitButton");
            if (subBtn) {
                subBtn.disabled = false;
            }
            return true;

        }
    }
    return false;
}

function chkEmail() {
    var email = document.getElementById("emailAdress");
    var emailValue = email.value;
    var index = emailValue.search( /^\S+\@\S+\.\S+$/ )
    if (email) {
        if (email.value == "") {
            var eDiv = document.getElementById("emailDiv");
            if (eDiv) {
                eDiv.classList.add("has-error");
                eDiv.classList.remove("has-success");
            }
            var eErr = document.getElementById("emailErr");
            if (eErr) {
                eErr.classList.remove("hide");
                eErr.classList.add("show");
            }
            return false;
        } else if (index != 0) {
            var navEDiv = document.getElementById("navEmailDiv");
            if (navEDiv) {
                navEDiv.classList.add("has-error");
                navEDiv.classList.remove("has-succeess");
            }
            var navEErr = document.getElementById("navEmailErr");
            if (navEErr) {
                navEErr.classList.remove("hide");
                navEErr.classList.add("show");
            }
        }
        else {
            var eDiv = document.getElementById("emailDiv");
            var navEDiv = document.getElementById("navEmailDiv");
            if (eDiv) {
                eDiv.classList.remove("has-error");
                eDiv.classList.add("has-success");
            } else if (navEDiv) {
                navEDiv.classList.remove("has-error");
                navEDiv.classList.add("has-success");
            }
            var eErr = document.getElementById("emailErr");
            var navEErr = document.getElementById("navEmailErr");
            if (eErr) {
                eErr.classList.add("hide");
                eErr.classList.remove("show");
            } else if (navEErr) {
                navEErr.classList.add("hide");
                navEErr.classList.remove("show");
            }
            var subBtn = document.getElementById("submitButton");
            if (subBtn) {
                subBtn.disabled = false;
            }
            return true;

        }
    }
    return false;
}

function chkState() {
    var state = document.getElementById("state-names");
    if (state) {
        if (state.value == "") {
            var stDiv = document.getElementById("stateDiv");
            if (stDiv) {
                stDiv.classList.add("has-error");
                stDiv.classList.remove("has-success");
            }
            var stErr = document.getElementById("stateErr");
            if (stErr) {
                stErr.classList.remove("hide");
                stErr.classList.add("show");
            }
            return false;
        } else {
            var stDiv = document.getElementById("stateDiv");
            if (stDiv) {
                stDiv.classList.remove("has-error");
                stDiv.classList.add("has-success");
            }
            var stErr = document.getElementById("stateErr");
            if (stErr) {
                stErr.classList.add("hide");
                stErr.classList.remove("show");
            }


            var subBtn = document.getElementById("submitButton");
            if (subBtn) {
                subBtn.disabled = false;
            }
            return true;
        }
    }
    return false;
}

function chkGender() {
    var gen = document.querySelector('input[name="gender"]:checked');

    if (!gen) {
        var genDiv = document.getElementById("genderDiv");
        if (genDiv) {
            genDiv.classList.add("has-error");
            genDiv.classList.remove("has-success");
        }
        var genErr = document.getElementById("genderErr");
        if (genErr) {
            genErr.classList.remove("hide");
            genErr.classList.add("show");
        }
        return false;
    } else {
        var genDiv = document.getElementById("genderDiv");
        if (genDiv) {
            genDiv.classList.remove("has-error");
            genDiv.classList.add("has-success");
        }
        var genErr = document.getElementById("genderErr");
        if (genErr) {
            genErr.classList.add("hide");
            genErr.classList.remove("show");
        }


        var subBtn = document.getElementById("submitButton");
        if (subBtn) {
            subBtn.disabled = false;
        }
        return true;
    }

}

function chkMarry() {
    var marry = document.querySelector('input[name="marry"]:checked');

    if (!marry) {
        var mDiv = document.getElementById("marryDiv");
        if (mDiv) {
            mDiv.classList.add("has-error");
            mDiv.classList.remove("has-success");
        }
        var mErr = document.getElementById("marryErr");
        if (mErr) {
            mErr.classList.remove("hide");
            mErr.classList.add("show");
        }
        return false;
    } else {
        var mDiv = document.getElementById("marryDiv");
        if (mDiv) {
            mDiv.classList.remove("has-error");
            mDiv.classList.add("has-success");
        }
        var mErr = document.getElementById("marryErr");
        if (mErr) {
            mErr.classList.add("hide");
            mErr.classList.remove("show");
        }


        var subBtn = document.getElementById("submitButton");
        if (subBtn) {
            subBtn.disabled = false;
        }
        return true;
    }

}

function registerHandlers() {
    document.getElementById("userDiv").onsubmit = chkUsername;
    document.getElementById("passDiv").onsubmit = chkPasswords;
    document.getElementById("secPassDiv").onsubmit = chkPasswords;
    document.getElementById("firstNDiv").onsubmit = chkFName;
    document.getElementById("lastNDiv").onsubmit = chkLName;
    document.getElementById("addDiv").onsubmit = chkAdd;
    document.getElementById("cityDiv").onsubmit = chkCity;
    document.getElementById("zipDiv").onsubmit = chkZip;
    document.getElementById("phoneDiv").onsubmit = chkPhone;
    document.getElementById("emailDiv").onsubmit = chkEmail;
    document.getElementById("stateDiv").onsubmit = chkState;
    document.getElementById("genderDiv").onsubmit = chkGender;
    document.getElementById("marryDiv").onsubmit = chkMarry;

}

