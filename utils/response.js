const responseOnSuccess = ( res, status, message, data=null ) => {
      return res.status(status).json({
        success: true,
        message,
        data
      })
}

const responseOnFailuire = ( res, status, message, error = null ) => {
    return res.status(status).json({
      success: false,
      message,
      error
    });
};


module.exports = { responseOnSuccess, responseOnFailuire };