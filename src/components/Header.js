import React, { useRef } from "react";
import { NavLink, Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { transfermovie } from "../redux/slices/searchSlice";

export default function Header() {
  let x1 = useRef();
  let navigate = useNavigate();
  let Dispatch = useDispatch();
  function myfunction(event) {
    event.preventDefault();
    console.log(x1.current.value);
    if (x1.current.value != "") {
      Dispatch(transfermovie(x1.current.value));
      navigate("/search");
    }
  }
  const brandName = useSelector((state) => state.datatransfer.brand);
  return (
    <>
      <style>{`
        /* Navbar background color */
        .navbar {
          background: linear-gradient(135deg, #2b1055, #7597de) !important;
        }

        /* Brand color */
        .navbar-brand {
          color: #fff !important;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        /* Nav links */
        .nav-link {
          color: #e2e2e2 !important;
        }

        .nav-link:hover {
          color: #fff !important;
          text-shadow: 0 0 6px rgba(255, 255, 255, 0.7);
        }

        /* Active link */
        .nav-link.active {
          color: #ffffff !important;
          font-weight: 700;
        }

        /* Dropdown menu */
        .dropdown-menu {
          background-color: #2b1055;
        }

        .dropdown-item {
          color: #fff !important;
        }

        .dropdown-item:hover {
          background-color: #513c8f;
        }

        /* Search button */
        .btn-outline-success {
          border-color: #ffffff;
          color: #ffffff;
        }

        .btn-outline-success:hover {
          background-color: #ffffff;
          color: #2b1055;
        }
      `}</style>

      <nav class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid">
          <a class="navbar-brand" href="#">
            Navbar
          </a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item">
                <Link class="nav-link active" aria-current="page" to="/">
                  Home {brandName}
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/Login">
                  Login
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/Register">
                  New User
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/Contact">
                  Contact
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/Show">
                  Show data
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/Adduser">
                  Add User
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/showuser">
                  Show User
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/comp1">
                  props Drilling
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/comp2">
                  props comp2
                </Link>
              </li>
              {/* <li class="nav-item">
              <Link class="nav-link" to="/comp3">
                props comp3
              </Link>
            </li>

            <li class="nav-item">
              <Link class="nav-link" to="/comp4">
                props comp4
              </Link>
            </li> */}
              <li class="nav-item">
                <Link class="nav-link" to="/toprated">
                  Top rated
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/upcoming">
                  Upcoming
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/popular">
                  Popular
                </Link>
              </li>

              <li class="nav-item">
                <Link class="nav-link" to="/comp10">
                  Comp 10
                </Link>
              </li>
              {/* <li class="nav-item">
              <Link class="nav-link" to="/comp11">
                Comp 11
              </Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link" to="/comp12">
                Comp 12
              </Link>
            </li> */}

              <li class="nav-item dropdown">
                <a
                  class="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Dropdown
                </a>
                <ul class="dropdown-menu">
                  <li>
                    <a class="dropdown-item" href="#">
                      Action
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" href="#">
                      Another action
                    </a>
                  </li>
                  <li>
                    <hr class="dropdown-divider" />
                  </li>
                  <li>
                    <a class="dropdown-item" href="#">
                      Something else here
                    </a>
                  </li>
                </ul>
              </li>
              <li class="nav-item">
                <a class="nav-link disabled" aria-disabled="true">
                  Disabled
                </a>
              </li>
            </ul>
            <form class="d-flex" role="search" onSubmit={myfunction}>
              <input
                ref={x1}
                class="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button class="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>
    </>
  );
}
